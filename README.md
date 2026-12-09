# ResourceRescue — integrated full-stack version

This project keeps the supplied React/Vite frontend and connects its core workflows to an Express + MongoDB Atlas backend. The existing ResourceRescue chatbot remains rule-based with predefined responses; it does not call an external AI service.

## Requirements
- Node.js 20.19+ (or a compatible current LTS release)
- A MongoDB Atlas cluster
- MongoDB Compass (optional, to view saved data)

## 1. Configure MongoDB Atlas
1. Create or open a free MongoDB Atlas cluster.
2. Create a database user with a username and password.
3. In Network Access, allow your current IP for local testing. For Render, add the appropriate server IP policy; `0.0.0.0/0` is broad access and should only be used if you understand the security trade-off.
4. Choose Connect > Drivers and copy the Node.js connection string.
5. Replace the username, password and cluster placeholder in the connection string.

## 2. Configure the project
1. Extract this ZIP.
2. In the project root, make a copy of `.env.example` named `.env`.
3. Fill in `MONGODB_URI`.
4. Set `JWT_SECRET` to a long, random secret. Do not share it or commit `.env`.

Example:
```
PORT=5000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.example.mongodb.net/resourcerescue?retryWrites=true&w=majority
JWT_SECRET=use-a-long-random-private-string-here
NODE_ENV=development
```

## 3. Run locally
Open a terminal in the extracted `ResourceRescue` project folder (the folder containing `package.json`) and run:
```
npm install
npm run build
npm start
```
Then open `http://localhost:5000`.
The backend serves the built React website and the API from the same origin.

Health check:
`http://localhost:5000/api/health`

## 4. Check data in Compass
Connect Compass using the same Atlas connection string. After registering and creating a resource/request, refresh the `resourcerescue` database. Collections are created automatically when the first records are saved:
- `users`
- `resources`
- `requests`

## 5. Deploy on Render
1. Upload the extracted project contents to a GitHub repository. Do not upload `.env`.
2. Create a Render Web Service connected to that repository.
3. Build Command: `npm install && npm run build`
4. Start Command: `npm start`
5. Add environment variables in Render: `MONGODB_URI`, `JWT_SECRET`, `NODE_ENV=production`.
6. Deploy and open the Render URL. Check `/api/health`.

## Included working flows
- Registration and login with bcrypt password hashing and signed JWT sessions.
- Create and search resource listings.
- Submit resource requests.
- Resource owners can approve, decline or mark requests completed.
- User dashboard and transaction/impact summaries.
- Existing predefined-response chatbot retained.

## Important limitations
- The AI assistant is a rule/keyword-based demo chatbot, not a live generative AI model.
- This is a student-project MVP, not a production-hardened service. Add stronger validation, account recovery, admin provisioning, audit logging and further security review before real public use.
- The admin summary route requires an admin role, but this starter does not expose public admin-role assignment. Do not make ordinary users admins from the browser.
- Existing demo data in `src/data.js` is retained as a reference but the connected resource/request pages now use MongoDB APIs.
