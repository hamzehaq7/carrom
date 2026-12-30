# Carrom Night Registration - Dubai

A simple registration system for your Carrom Bot Night tournament in Dubai.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. The app will be available at `http://localhost:3000`

## Pages

- **Main Registration** (`/` or `/index.html`): Where players scan QR code and enter their name
- **Admin Dashboard** (`/admin.html`): View all players and their board assignments, reset data

## How It Works

- Players register by entering their name
- System automatically assigns them to one of 6 boards (balanced to keep even distribution)
- Players see their assigned board number immediately
- Admin can view all registrations in real-time

## For the Event

1. Deploy this to a public URL (e.g., Vercel, Netlify, or use ngrok for local testing)
2. Update the QR code URL in `public/index.html` line 168 to your deployed URL
3. Print the QR code or display it on a screen
4. Open the admin dashboard on a laptop/tablet to track registrations
5. Click "Reset All Data" before the event starts

## Tournament Format

- 6 groups (boards), up to 5 players each
- **Match Rules: First to 2 wins or 5-minute time limit per match** (applies to all stages)
- Group stage: 5-minute matches, best score wins
- One winner per group advances to quarterfinals
- 3 quarterfinals (1v1) → 3 semifinalists + 1 lucky loser
- 2 semifinals → 2 finalists
- Final → Champion

## API Endpoints

- `POST /api/register` - Register a new player (body: `{ name }`)
- `GET /api/players` - Get all players and board counts
- `GET /api/players/:board` - Get players for a specific board
- `POST /api/reset` - Reset all player data
