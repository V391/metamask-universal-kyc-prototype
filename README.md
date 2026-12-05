# Universal KYC Onboarding Flow Prototype for MetaMask Passport

This is a prototype for a low-friction KYC onboarding flow leveraging MetaMask Passport's reusable identity layer to reduce repeated user verifications across MetaMask products while maintaining compliance standards. It also includes a simple analytics funnel to measure onboarding times and user activation improvements.

The prototype consists of a Node.js Express backend simulating compliance verification logic and a React frontend demonstrating the onboarding UI flow integrating MetaMask Passport. It includes sample reusable identity data and a basic funnel tracking.

## Diagram

```mermaid
flowchart TD
    A[User starts onboarding] --> B[Check for existing MetaMask Passport identity]
    B -- Yes --> C[Reuse verified identity for KYC]
    B -- No --> D[Prompt user to complete identity verification]
    D --> E["Compliance checks (KYC, KYB, CDD)"]
    E --> F[Store verified reusable identity]
    C & F --> G[Complete onboarding]
    G --> H[Record funnel analytics]
```

## How to run

1. Make sure you have Node.js (>=14) and npm installed.
2. In the project root, run `npm install` to install dependencies.
3. Run `npm start` to start the backend server.
4. In another terminal, run `npm run client` to start the React frontend.
5. Open http://localhost:3000 in your browser to interact with the prototype.

The onboarding flow will simulate checking for a reusable identity and compliance verification. You can see funnel analytics logs in the backend console summarizing user progression and timing.

## Assumptions

- We assume MetaMask Passport exposes a reusable identity layer accessible via client APIs (simulated here).
- Compliance workflows (KYC, KYB, CDD) are simplified into a mock verification function returning success.
- Analytics focus on funnel steps: start, identity check, verification completion, and onboarding complete.
- Real blockchain or MetaMask APIs are not called; this is a prototype to demonstrate user flow and concept.
- Privacy and trust are emphasized by simulating minimal data requests and reuse of verified identity.

More details on how it was built are in HOW-IT-WAS-BUILT.md
