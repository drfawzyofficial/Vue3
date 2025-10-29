# Quick Start Guide

## Installation & Setup

### 1. Install Dependencies

```bash
cd client-side
npm install
```

### 2. Configure Environment

Create a `.env` file with:
```
VITE_API_URL=http://localhost:3000
```

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3001`

## Prerequisites

Make sure you have:
- Node.js 16+ installed
- Backend server running on `http://localhost:3000`
- MongoDB running (for the backend)

## First Time Setup

1. Start the backend server (from `server-side/` directory):
   ```bash
   npm start
   ```

2. Start the client (from `client-side/` directory):
   ```bash
   npm run dev
   ```

3. Open your browser to `http://localhost:3001`

4. Create an account using the signup form

5. Login and explore the features!

## Features Available

✅ **Authentication** - Sign up and login
✅ **Dashboard** - Overview of system stats
✅ **Real-Time Chat** - Instant messaging with audio support
✅ **User Management** - View all users
✅ **Profile** - Update your profile

## Troubleshooting

### Port Already in Use
If port 3001 is already in use, change it in `vite.config.js`

### Cannot Connect to Backend
- Ensure backend server is running on port 3000
- Check `.env` file has correct API URL
- Verify CORS is configured on the backend

### Audio Recording Not Working
- Browser requires HTTPS or localhost for microphone access
- Check browser permissions for microphone
- Try a different browser (Chrome recommended)

## Build for Production

```bash
npm run build
```

The output will be in the `dist/` directory.

## Need Help?

Check the full README.md for more detailed information.

