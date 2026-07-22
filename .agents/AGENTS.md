# Deployment & Verification Rules

## Local Verification & Preview Protocol
1. **Always Verify Locally First:** Whenever any code, component, or design changes are made to the project, always run `npm run dev` (or `npm run build`) before finalizing the step so the user can cross-check and review the changes locally.
2. **Never Deploy Without Explicit Approval:** Never execute production deployment commands (`npx vercel --prod`, `vercel deploy --prod`, or any command that updates the real live Vercel site) without first asking for and receiving explicit, unambiguous permission from the user.
