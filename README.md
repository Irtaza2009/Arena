# Arena

<img width="1604" height="632" alt="Arena (5)" src="https://github.com/user-attachments/assets/e89b246b-34c2-4092-811f-2b3022d7212f" />

A project submission and voting platform for events hosted by the Special Activities Division (SAD), Hack Club!

## Features

- **Slack Authentication:** Secure login using Slack.
- **Project Submission:** Submit your project with demo URL, source code, image, project name, and description.
- **HackaTime Integration:** Optionally link your HackaTime projects and display total time spent.
- **Project Gallery:** Browse all submitted projects in a clean, card-based gallery.
- **Voting System:** Vote for your favorite projects in multiple categories (Creativity, Fun, Accessibility).
- **Admin Live Leaderboard:** To view real-time results of the voting process.
- **Admin Panel:** For viewing submissions, users, and analytics.

## Local development

### Prerequisites

- Node.js 14 or newer and npm
- A MongoDB database (local or hosted)
- A Slack app configured for OAuth, with `http://localhost:5000/auth/slack/callback` registered as a redirect URL

### Configure environment

Copy `arena-backend/.env.example` to `arena-backend/.env` and fill in the database URI, secrets, and Slack OAuth credentials. For local development, use the example's local Slack callback URL. The frontend automatically uses the local backend at `localhost` and the production backend elsewhere, so it needs no API URL setting.

### Run the app

Open two terminals from the repository root:

```bash
cd arena-backend
npm install
npm start
```

```bash
cd arena-frontend
npm install
npm start
```

The backend listens on `http://localhost:5000`; the frontend is available at `http://localhost:3000`. To use Slack login locally, the Slack app's redirect URL must exactly match the backend `SLACK_REDIRECT_URI`.

### Build

Create a production frontend build with:

```bash
cd arena-frontend
npm run build
```

The frontend build is written to `arena-frontend/build`. The backend is a Node.js/Express service and is started with `npm start`.

## Deployment

The backend includes a Vercel configuration in `arena-backend/vercel.json`. Deploy `arena-backend/` as the backend project and configure the same seven variables shown in `arena-backend/.env.example`. Set `NODE_ENV=production`. The Slack redirect URI must be the deployed backend's `/auth/slack/callback` URL and must also be registered in the Slack app.

## Credits

[CSS Sword](https://codepen.io/judag/full/VrpywV/)

Made by [Irtaza](https://irtaza.xyz/)
