# ElProject - Client Side 🚀

A modern, feature-rich chat application built with Vue 3, Vite, and Tailwind CSS. This is the client-side application that connects to the ElProject backend server.

![Vue 3](https://img.shields.io/badge/Vue-3.x-42b883?style=flat&logo=vue.js)
![Vite](https://img.shields.io/badge/Vite-5.x-646cff?style=flat&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38bdf8?style=flat&logo=tailwind-css)
![Socket.IO](https://img.shields.io/badge/Socket.IO-4.x-010101?style=flat&logo=socket.io)

## ✨ Features

### 🔐 Authentication System
- **User Registration** - Signup with email and phone (both mandatory)
- **Secure Login** - Login with email or phone number
- **Password Recovery** - Forgot password with email verification
- **Email Verification** - Verify email address with 6-digit code
- **JWT Authentication** - Secure token-based authentication

### 💬 Real-Time Chat
- **Public Chat Room** - General chat room for all users
- **Real-Time Messaging** - Instant message delivery with Socket.IO
- **Online Status** - See who's online
- **Message History** - View previous messages

### 👥 Friend System
- **Send Friend Requests** - Connect with other users
- **Accept/Reject Requests** - Manage incoming friend requests
- **Friends List** - View all your friends
- **Friend Search** - Find and add friends

### 💌 Private Messaging
- **One-on-One Chat** - Private conversations with friends
- **Real-Time Updates** - Instant message notifications
- **Conversation History** - View all your private conversations
- **Friend-Only Messaging** - Only message with accepted friends

### 👤 Profile Management
- **Edit Profile** - Update name, email, phone
- **Avatar Upload** - Custom profile picture
- **Change Password** - Update your password securely
- **Delete Account** - Remove your account permanently

### 🎨 Beautiful UI/UX
- **Modern Design** - Clean and intuitive interface
- **Responsive Layout** - Works on all devices
- **Smooth Animations** - Engaging user experience
- **Dark Mode Ready** - Beautiful color scheme
- **Toast Notifications** - User-friendly alerts

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Backend server running (see server-side repository)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/elproject-client.git
cd elproject-client
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure API endpoint**

Edit `src/services/api.js` to point to your backend:
```javascript
const API_BASE_URL = 'http://localhost:3000'; // Your backend URL
```

4. **Start development server**
```bash
npm run dev
```

5. **Open in browser**
```
http://localhost:3001
```

## 📁 Project Structure

```
client-side/
├── public/                  # Static assets
├── src/
│   ├── components/          # Reusable Vue components
│   │   ├── EmojiPicker.vue
│   │   ├── MainLayout.vue
│   │   └── NotificationToast.vue
│   ├── router/              # Vue Router configuration
│   │   └── index.js
│   ├── services/            # API services
│   │   └── api.js
│   ├── stores/              # Pinia state management
│   │   └── auth.js
│   ├── utils/               # Utility functions
│   │   └── socket.js
│   ├── views/               # Page components
│   │   ├── ChatView.vue
│   │   ├── DashboardView.vue
│   │   ├── ForgotPasswordView.vue
│   │   ├── FriendsView.vue
│   │   ├── LoginView.vue
│   │   ├── PrivateChatView.vue
│   │   ├── ProfileView.vue
│   │   └── SignupView.vue
│   ├── App.vue              # Root component
│   ├── main.js              # Application entry point
│   └── style.css            # Global styles
├── index.html               # HTML template
├── package.json             # Dependencies
├── tailwind.config.js       # Tailwind configuration
├── vite.config.js           # Vite configuration
└── README.md                # This file
```

## 🛠️ Tech Stack

### Core
- **Vue 3** - Progressive JavaScript framework
- **Vite** - Next generation frontend tooling
- **Vue Router** - Official router for Vue.js
- **Pinia** - State management for Vue

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **PostCSS** - CSS transformations
- **Custom Animations** - Smooth transitions and effects

### Real-Time
- **Socket.IO Client** - Real-time bidirectional event-based communication

### HTTP Client
- **Axios** - Promise-based HTTP client

## 📱 Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🔧 Configuration

### API Configuration

Edit `src/services/api.js`:

```javascript
const API_BASE_URL = process.env.VITE_API_URL || 'http://localhost:3000';
```

### Socket Configuration

Edit `src/utils/socket.js`:

```javascript
const SOCKET_URL = process.env.VITE_SOCKET_URL || 'http://localhost:3000';
```

### Environment Variables

Create a `.env.local` file:

```env
VITE_API_URL=http://localhost:3000
VITE_SOCKET_URL=http://localhost:3000
```

## 🎨 Customization

### Tailwind Configuration

Edit `tailwind.config.js` to customize colors, fonts, and more:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          // ... add your colors
        }
      }
    }
  }
}
```

## 📚 Key Components

### Authentication Store (`src/stores/auth.js`)
- Manages user authentication state
- Handles login, signup, logout
- JWT token management
- User profile data

### API Service (`src/services/api.js`)
- Centralized API calls
- Automatic token injection
- Error handling
- Request/response interceptors

### Socket Service (`src/utils/socket.js`)
- Real-time communication setup
- Event listeners
- Message handling
- Connection management

### Main Layout (`src/components/MainLayout.vue`)
- Navigation bar
- Sidebar
- User menu
- Notifications

## 🔐 Security Features

- JWT token authentication
- Automatic token refresh
- Protected routes
- Input validation
- XSS protection
- CSRF protection

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints for all devices
- Touch-friendly interface
- Optimized for tablets
- Desktop-enhanced experience

## 🎯 Features in Detail

### Authentication Flow
1. User signs up with email, phone, and password
2. Verification code sent to email
3. User verifies email
4. JWT token issued
5. Token stored in localStorage
6. Automatic token validation on protected routes

### Chat System
1. Connect to Socket.IO server
2. Authenticate with JWT
3. Join chat rooms
4. Send/receive messages in real-time
5. Message history loaded from server

### Friend System
1. Search for users
2. Send friend requests
3. Accept/reject requests
4. View friends list
5. Start private conversations

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change port in package.json or run:
npm run dev -- --port 3002
```

### API Connection Issues
- Check backend server is running
- Verify API_BASE_URL in api.js
- Check CORS configuration on backend

### Socket Connection Fails
- Verify Socket.IO server is running
- Check SOCKET_URL configuration
- Ensure JWT token is valid

## 📈 Performance

- Vite's lightning-fast HMR
- Code splitting
- Lazy loading routes
- Optimized bundle size
- Tree shaking

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

- **Your Name** - *Initial work*

## 🙏 Acknowledgments

- Vue.js team for the amazing framework
- Tailwind CSS for the utility-first CSS
- Socket.IO for real-time communication
- All contributors and supporters

## 📞 Support

For support, email your-email@example.com or create an issue in the repository.

## 🔗 Related Projects

- [ElProject Backend](https://github.com/YOUR_USERNAME/elproject-server) - Backend server

## 📸 Screenshots

<!-- Add screenshots here -->

## 🚧 Roadmap

- [ ] Add voice messages
- [ ] Video calling
- [ ] Group chats
- [ ] File sharing
- [ ] Message reactions
- [ ] Dark mode toggle
- [ ] PWA support
- [ ] Push notifications

---

Made with ❤️ using Vue 3, Vite, and Tailwind CSS
