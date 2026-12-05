import React, { useState } from 'react';

const API_BASE = 'http://localhost:4000/api';

export default function App() {
  const [userId, setUserId] = useState('user123');
  const [step, setStep] = useState('start');
  const [identityExists, setIdentityExists] = useState(null);
  const [formData, setFormData] = useState({ fullName: '', dob: '', documentNumber: '' });
  const [message, setMessage] = useState('');

  async function recordEvent(endpoint) {
    try {
      await fetch(`${API_BASE}/${endpoint}`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ userId })
      });
    } catch (e) {
      // Fail silently
    }
  }

  async function startOnboarding() {
    await recordEvent('onboarding-start');
    setStep('checkIdentity');
    // Check identity
    try {
      const res = await fetch(`${API_BASE}/check-identity`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ userId })
      });
      const data = await res.json();
      setIdentityExists(data.exists);
      if (data.exists) {
        setMessage('Found a verified MetaMask Passport identity. Reusing for onboarding.');
        // skip verification form
        await recordEvent('onboarding-complete');
        setStep('done');
      } else {
        setStep('verifyForm');
      }
    } catch (e) {
      setMessage('Error checking identity.');
    }
  }

  function handleInputChange(e) {
    const {name, value} = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }

  async function submitVerification(e) {
    e.preventDefault();
    setMessage('Verifying identity...');
    try {
      const res = await fetch(`${API_BASE}/verify-identity`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ userId, ...formData })
      });
      const data = await res.json();
      if (data.verified) {
        setMessage('Verification successful! Completing onboarding...');
        await recordEvent('onboarding-complete');
        setStep('done');
      } else {
        setMessage('Verification failed.');
      }
    } catch (e) {
      setMessage('Error during verification.');
    }
  }

  return (
    <div style={{ maxWidth: 400, margin: 'auto', fontFamily: 'Arial, sans-serif' }}>
      <h2>MetaMask Passport Universal KYC Onboarding</h2>
      {(step === 'start') && (
        <>
          <p>Enter your user ID to start onboarding:</p>
          <input value={userId} onChange={e => setUserId(e.target.value)} />
          <button onClick={startOnboarding} style={{ marginTop: 8 }}>Start Onboarding</button>
        </>
      )}

      {(step === 'verifyForm') && (
        <form onSubmit={submitVerification} style={{display: 'flex', flexDirection: 'column'}}>
          <label>Full Name:
            <input name="fullName" value={formData.fullName} onChange={handleInputChange} required />
          </label>
          <label>Date of Birth:
            <input name="dob" type="date" value={formData.dob} onChange={handleInputChange} required />
          </label>
          <label>Document Number:
            <input name="documentNumber" value={formData.documentNumber} onChange={handleInputChange} required />
          </label>
          <button type="submit" style={{ marginTop: 12 }}>Submit Verification</button>
        </form>
      )}

      {(step === 'done') && (
        <p>Onboarding complete. Thank you!</p>
      )}

      {message && <p style={{marginTop: 20, fontStyle: 'italic'}}>{message}</p>}

    </div>
  );
}
