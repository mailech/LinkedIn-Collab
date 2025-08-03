# Pulse - Social Media Application

A modern, full-featured social media application built with React.js, featuring real-time authentication, post creation, likes, comments, and a beautiful responsive UI.

## 🚀 Features

### Authentication System
- **User Registration & Login**: Complete authentication flow with email/password
- **Protected Routes**: Automatic redirection to login for unauthenticated users
- **Session Management**: Persistent login state with localStorage
- **Logout Functionality**: Secure logout with automatic redirect

### Social Media Features
- **Post Creation**: Create posts with optional titles and content
- **Real-time Feed**: View posts from all users in chronological order
- **Like System**: Like and unlike posts with real-time updates
- **Comment System**: Add comments to posts with threaded discussions
- **User Profiles**: View and manage user profiles
- **Responsive Design**: Mobile-first design that works on all devices

### Technical Features
- **Real API Integration**: Connected to Base44 API for data persistence
- **Modern UI/UX**: Beautiful interface with Tailwind CSS and Framer Motion
- **Type Safety**: Built with TypeScript for better development experience
- **Fast Development**: Hot reload with Vite for rapid development
- **Component Architecture**: Reusable UI components for consistency

## 🛠 Tech Stack

- **Frontend**: React.js 18 with Hooks
- **Build Tool**: Vite 4.5
- **Styling**: Tailwind CSS 3
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: React Router DOM 6
- **API**: Base44 REST API
- **Authentication**: Custom JWT-based system

## 📁 Project Structure

```
src/
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── button.jsx
│   │   ├── card.jsx
│   │   ├── loading-state.jsx
│   │   ├── empty-state.jsx
│   │   └── toast.jsx
│   └── feed/
│       └── PostCard.jsx    # Post display component
├── entities/               # API data models
│   ├── user.js            # User authentication & management
│   ├── post.js            # Post CRUD operations
│   ├── like.js            # Like/unlike functionality
│   ├── comment.js         # Comment system
│   └── all.js             # Centralized exports
├── pages/                  # Application pages
│   ├── Login.jsx          # Authentication page
│   ├── Signup.jsx         # User registration
│   ├── Home.jsx           # Main feed
│   ├── Messages.jsx       # Messaging system
│   ├── Profile.jsx        # User profile
│   ├── CreatePost.jsx     # Post creation
│   └── PostDetail.jsx     # Individual post view
├── utils/
│   └── index.js           # Utility functions
├── App.jsx                # Main application component
├── Layout.jsx             # Application layout
├── main.jsx               # Application entry point
└── index.css              # Global styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pulse-social-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## 🔐 Authentication

The application includes a complete authentication system:

### Login
- Navigate to `/login`
- Enter any email and password (demo mode)
- You'll be redirected to the main feed

### Registration
- Navigate to `/signup`
- Fill in your details
- Create your account

### Protected Routes
All main application routes require authentication. Unauthenticated users are automatically redirected to the login page.

## 📱 Available Pages

### Public Pages
- **Login** (`/login`): User authentication
- **Signup** (`/signup`): User registration

### Protected Pages
- **Home** (`/`): Main social media feed
- **Messages** (`/messages`): Messaging system
- **Profile** (`/profile`): User profile management
- **Create Post** (`/create-post`): Post creation form
- **Post Detail** (`/post?postId=123`): Individual post view

## 🎨 UI Components

### Core Components
- **Button**: Multiple variants (default, outline, ghost)
- **Card**: Content containers with headers, content, and footers
- **LoadingState**: Loading spinners and states
- **EmptyState**: Empty content placeholders
- **Toast**: Notification system

### Layout Components
- **Layout**: Main application layout with navigation
- **PostCard**: Individual post display component

## ⚙️ Configuration

### Environment Variables
The application uses the following Base44 API configuration:
- **API Base URL**: `https://app.base44.com/api/apps/688f9a19c92c0e29a5b46b13`
- **API Key**: `a8c3e5bad13444489b41f9bddd622cfd`

### API Endpoints
- **Posts**: `/entities/Post`
- **Likes**: `/entities/Like`
- **Comments**: `/entities/Comment`
- **Users**: `/entities/User`

## 🔧 Development

### Available Scripts
- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build

### Code Structure
- **Components**: Reusable UI components in `src/components/`
- **Pages**: Application pages in `src/pages/`
- **Entities**: API data models in `src/entities/`
- **Utils**: Helper functions in `src/utils/`

## 🐛 Debugging

### Common Issues
1. **API Connection**: Check network connectivity and API key
2. **Authentication**: Clear localStorage if login issues persist
3. **Build Errors**: Ensure all dependencies are installed

### Development Tools
- **React DevTools**: Browser extension for React debugging
- **Network Tab**: Monitor API requests and responses
- **Console**: Check for JavaScript errors and API logs

## 🚀 Future Enhancements

### Planned Features
- [ ] Real-time notifications
- [ ] Image and video uploads
- [ ] User search functionality
- [ ] Direct messaging
- [ ] Post sharing
- [ ] User following system
- [ ] Advanced post filtering
- [ ] Dark mode theme

### Technical Improvements
- [ ] Real-time updates with WebSockets
- [ ] Offline support with service workers
- [ ] Progressive Web App (PWA) features
- [ ] Advanced caching strategies
- [ ] Performance optimizations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:
1. Check the debugging section above
2. Review the console for error messages
3. Ensure all dependencies are properly installed
4. Verify API connectivity and credentials

---

**Built with ❤️ using React.js and Base44 API** 