const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// In-memory store for reusable identities
const reusableIdentities = new Map(); // userId => identity object

// In-memory funnel analytics
const funnelStats = {
  started: 0,
  checkedIdentity: 0,
  completedVerification: 0,
  onboardingComplete: 0
};

// Simulate compliance verification (KYC, KYB, CDD)
function complianceCheck(identityData) {
  // For prototype, accept any data and mark as verified
  return {
    verified: true,
    compliancePassDate: new Date().toISOString(),
    details: 'Compliance checks passed (KYC, KYB, CDD)'
  };
}

// Endpoint to simulate identity check
app.post('/api/check-identity', (req, res) => {
  funnelStats.checkedIdentity++;
  const { userId } = req.body;
  if (!userId) {
    return res.status(400).json({error: 'userId is required'});
  }
  if (reusableIdentities.has(userId)) {
    return res.json({exists: true, identity: reusableIdentities.get(userId)});
  } else {
    return res.json({exists: false});
  }
});

// Endpoint to submit identity for verification
app.post('/api/verify-identity', (req, res) => {
  funnelStats.completedVerification++;
  const { userId, fullName, dob, documentNumber } = req.body;
  if (!userId || !fullName || !dob || !documentNumber) {
    return res.status(400).json({error: 'Missing required identity fields'});
  }

  const complianceResult = complianceCheck({fullName, dob, documentNumber});
  if (!complianceResult.verified) {
    return res.status(403).json({error: 'Compliance verification failed'});
  }

  // Store reusable identity
  reusableIdentities.set(userId, {
    fullName,
    dob,
    documentNumber: '[redacted]',
    compliancePassDate: complianceResult.compliancePassDate
  });

  return res.json({verified: true});
});

// Endpoint to record funnel event 'onboarding complete'
app.post('/api/onboarding-complete', (req, res) => {
  funnelStats.onboardingComplete++;
  return res.json({message: 'Onboarding completion recorded'});
});

// Endpoint to get funnel stats for demo
app.get('/api/funnel-stats', (req, res) => {
  res.json(funnelStats);
});

// Track onboarding start event
app.post('/api/onboarding-start', (req, res) => {
  funnelStats.started++;
  res.json({message: 'Onboarding started recorded'});
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Universal KYC prototype backend running on http://localhost:${PORT}`);
});
