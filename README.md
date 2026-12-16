# Watchly

Watchly is a video streaming app with real-time watch rooms. Users can browse videos, while a room host can invite members to watch together, control playback, and chat.

## Features

- Account registration and login
- Browse and search videos
- Watch video details and playback
- Create watch rooms and share a room code
- Request to join rooms; hosts can accept or reject requests
- Synchronized host-controlled playback
- Real-time room chat
- Admin video uploads with thumbnails

## Tech stack

- **Client:** React, TypeScript, Vite, Redux Toolkit, TanStack Query, Video.js React, Socket.IO Client
- **Server:** Node.js, Express, TypeScript, Socket.IO
- **Database:** MongoDB with Mongoose
- **Media storage:** Cloudinary

## Requirements

- Node.js and npm
- MongoDB connection string
- Cloudinary account credentials

## Setup

### 1. Configure the server

Create `server/.env`:

```env
PORT=8080
MONGO_URI=your_mongodb_connection_string
ACCESS_TOKEN_SECRET=your_access_token_secret
REFRESH_TOKEN_SECRET=your_refresh_token_secret
CLOUDINARY_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Install dependencies and start the server:

```bash
cd server
npm install
npm run dev
```

The API is available at `http://localhost:8080`. Visit `http://localhost:8080/health` to verify the server is running.

### 2. Configure the client

Create `client/.env`:

```env
VITE_SOCKET_URL=http://localhost:8080
```

Install dependencies and start the client:

```bash
cd client
npm install
npm run dev
```

Open the local URL printed by Vite.

## Usage

1. Register or log in.
2. Browse the video library and choose a video.
3. Open the watch-together panel and create a room.
4. Share the room code with others.
5. Members can request to join; the host accepts or rejects requests.
6. The host controls playback for the room. Members receive synchronized playback updates and can chat.

Video upload and management routes require an admin account.

## Available scripts

### Client (`client/`)

- `npm run dev` — start the Vite development server
- `npm run build` — type-check and build the client
- `npm run lint` — run ESLint
- `npm run preview` — preview the production build

### Server (`server/`)

- `npm run dev` — start the server in watch mode
- `npm run build` — compile the server
- `npm start` — start the compiled server

## Project structure

```text
client/
  src/
    app/       # Application setup, routing, and store
    feature/   # Auth, videos, watch rooms, and other features
    shared/    # Shared client utilities

server/
  src/
    app/          # Express app
    config/       # Environment and database configuration
    controllers/  # HTTP request handlers
    middleware/   # Authentication, uploads, and request middleware
    models/       # Mongoose models
    routes/       # API routes
    services/     # External services such as Cloudinary
    socket/       # Real-time room, chat, and playback events
```