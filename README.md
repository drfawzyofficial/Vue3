# ElProject Client - Vue 3 Application

A modern, high-quality Vue 3 client application built with Composition API for real-time chat and user management.

## 🚀 Features

- **Modern Vue 3** - Built with Composition API for better reactivity and performance
- **Real-Time Chat** - Socket.IO integration for instant messaging
- **Audio Messaging** - Record and send voice messages
- **User Management** - Complete user profile and management system
- **JWT Authentication** - Secure user authentication and authorization
- **Beautiful UI** - Modern design with Tailwind CSS
- **Responsive Design** - Works seamlessly on all devices
- **State Management** - Pinia for efficient state management
- **Router** - Vue Router for navigation with route guards

## 📁 Project Structure

```
client-side/
├── index.html                  # HTML entry point
├── package.json               # Dependencies
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── postcss.config.js          # PostCSS configuration
└── src/
    ├── main.js                # Application entry point
    ├── App.vue                # Root component
    ├── style.css              # Global styles
    ├── components/
    │   └── MainLayout.vue     # Main layout with sidebar
    ├── views/
    │   ├── LoginView.vue      # Login page
    │   ├── SignupView.vue     # Signup page
    │   ├── DashboardView.vue  # Dashboard
    │   ├── ChatView.vue       # Real-time chat
    │   ├── UsersView.vue      # User management
    │   └── ProfileView.vue    # User profile
    ├── stores/
    │   └── auth.js            # Authentication store (Pinia)
    ├── services/
    │   └── api.js             # Axios API service
    ├── utils/
    │   └── socket.js          # Socket.IO utilities
    └── router/
        └── index.js           # Vue Router configuration
```

## 🛠️ Technologies

- **Vue 3** - Progressive JavaScript framework
- **Composition API** - Modern Vue 3 API for logic composition
- **Vue Router** - Official router for Vue.js
- **Pinia** - State management library for Vue
- **Vite** - Next-generation frontend build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Triangle.IO Client** - Real-time bidirectional communication
- **Axios** - Promise-based HTTP client
- **Heroicons** - Beautiful SVG icons

## ⚙️ Installation

1. **Install dependencies**
   ```bash
   cd client-side
   npm install
   ```

2. **Create environment file**

   Create a `.env` file in the root directory:
   ```env
   VITE_API_URL=http://localhost:3000
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

   The application will be available at `http://localhost:3001`

## 🎨 Features Overview

### Authentication
- Secure login and registration
- JWT token-based authentication
- Protected routes with navigation guards
- Automatic token refresh

### Dashboard
- Overview of system statistics
- Quick access to all features
- Real-time updates
- Beautiful visual design

### Real-Time Chat
- Instant messaging with Socket.IO
- Audio message recording
- Message history
- Online user indicators
- Beautiful chat interface

### User Management
- View all registered users
- User profiles and statistics
- Search and filter capabilities
- Responsive tables

### Profile Management
- Update personal information
- Change profile settings
- View account details

## 📡 API Integration

The client communicates with the server-side API for:

- **Authentication** (`/auth/*`)
- **Chat Messages** (`/api/messages`)
- **Audio Upload** (`/upload-audio`)
- **User Management** (`/users`)
- **Real-Time Communication** (Socket.IO)

## 🎯 Usage

### Authentication Flow

1. **Sign Up**: Create a new account
2. **Login**: Access with your credentials
3. **Dashboard**: View your overview
4. **Chat**: Start messaging with others
5. **Manage**: View and manage users

### Sending Messages

**Text Messages:**
- Type your message in the input field
- Press Enter or click the send button

**Audio Messages:**
- Click the microphone icon
- Record your message
- Click again to stop and send

## 🎨 UI/UX Features

- **Modern Design**: Clean and intuitive interface
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Smooth Animations**: Subtle transitions and effects
- **Color-Coded Feedback**: Visual indicators for different states
- **Loading States**: Clear feedback during operations
- **Error Handling**: User-friendly error messages
- **Accessibility**: Keyboard navigation and screen reader support

## 🔒 Security

- JWT token storage in localStorage
- Automatic token injection in API requests
- Route guards for protected pages
- Secure password handling
- CORS configuration

## 📦 Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

```bash
npm run preview
```

Preview the production build locally.

## 🌐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | http://localhost:3000 |

## 🐛 Troubleshooting

### Socket.IO Connection Issues
- Ensure the backend server is running
- Check CORS configuration on the server
- Verify the API URL in `.env`

### Audio Recording Not Working
- Grant microphone permissions in the browser
- Ensure HTTPS or localhost (required for getUserMedia)

### API Request Errors
- Verify backend server is running on port 3000
- Check API endpoint URLs
- Verify JWT token is valid

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is part of the ElProject application suite.

## 👤 Author

**Abdulrahman Fawzy**
- Email: abdulrahmanfawzy999@gmail.com
- GitHub: [@drfawzyofficial](https://github.com/drfawzyofficial)

## 🙏 Acknowledgments

- Vue.js team for the amazing framework
- Tailwind CSS for the utility-first approach
- Socket.IO for real-time capabilities
- All open-source contributors

