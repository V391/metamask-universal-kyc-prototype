# How It Was Built

1. Read MetaMask Passport public documentation to learn about the reusable identity layer and common compliance workflows:
   - Assumed reusable identity can be checked via client-side call
   - Compliance workflow involves KYC, KYB, and CDD checks

2. Designed a simple onboarding flow to first check if the user has a reusable verified identity.

3. Built a React frontend to simulate the user's onboarding experience with flow steps:
   - Start onboarding
   - Check identity presence
   - If none, prompt for verification form
   - Submit for verification
   - Complete onboarding

4. Created a Node.js Express backend to simulate compliance verification and keep funnel analytics:
   - API endpoint to verify identity details
   - API endpoint to record funnel events
   - In-memory storage for reusable identities and analytics stats

5. Connected frontend to backend APIs to simulate logical flow and funnel event tracking.

6. Added simple logs showing funnel progression times and conversion counts in the backend console.

7. Created README.md explaining the project, how to run it, and assumptions.

No real MetaMask or blockchain integration performed, only simulated behavior with sample data.

This repository can be cloned and started with `npm install` and `npm start` for backend, and `npm run client` for frontend.
