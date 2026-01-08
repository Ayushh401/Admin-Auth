# Admin Auth - React Authentication & API Integration

A modern React application demonstrating authentication flow, API integration, and route protection. Built as a senior developer assignment showcasing best practices in frontend development.

![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react)
![React Router](https://img.shields.io/badge/React_Router-6.20-CA4245?logo=react-router)
![Axios](https://img.shields.io/badge/Axios-1.6-5A29E4?logo=axios)

## 🚀 Features

### Authentication
- ✅ Login form with email/password validation
- ✅ Token-based authentication using ReqRes API
- ✅ Token storage in localStorage
- ✅ Token expiry handling (configurable)
- ✅ Automatic logout on token expiration

### Route Protection
- ✅ Protected dashboard route
- ✅ Automatic redirect to login for unauthenticated users
- ✅ Redirect back to intended page after login

### API Integration
- ✅ Axios with request/response interceptors
- ✅ Centralized API error handling
- ✅ Loading states during API calls
- ✅ Retry functionality on errors
- ✅ Pagination support

### User Experience
- ✅ Beautiful, modern dark theme UI
- ✅ Responsive design
- ✅ Smooth animations
- ✅ Meaningful error messages
- ✅ Session timer display

## 📁 Project Structure

```
admin-auth/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ErrorMessage.js      # Error display with retry
│   │   ├── Header.js            # Navigation header
│   │   ├── Loader.js            # Loading spinner
│   │   ├── ProtectedRoute.js    # Route guard component
│   │   └── UserCard.js          # User display card
│   ├── config/
│   │   └── environment.js       # Environment configuration
│   ├── context/
│   │   └── AuthContext.js       # Authentication context
│   ├── pages/
│   │   ├── Dashboard.js         # Protected dashboard page
│   │   └── Login.js             # Login page
│   ├── services/
│   │   ├── api.js               # Axios instance with interceptors
│   │   ├── authService.js       # Authentication service
│   │   └── userService.js       # User API service
│   ├── styles/
│   │   ├── index.css            # Global styles & CSS variables
│   │   ├── App.css              # App container styles
│   │   ├── Dashboard.css        # Dashboard page styles
│   │   ├── ErrorMessage.css     # Error component styles
│   │   ├── Header.css           # Header component styles
│   │   ├── Loader.css           # Loader component styles
│   │   ├── Login.css            # Login page styles
│   │   └── UserCard.css         # User card styles
│   ├── App.js                   # Main app component with routes
│   └── index.js                 # App entry point
├── package.json
└── README.md
```

## 🛠️ Installation

1. **Clone or extract the project**
   ```bash
   cd "Admin Auth"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔐 Demo Credentials

Use the following credentials to test the login:

| Email | Password |
|-------|----------|
| admin@example.com | password123 |

Or click "Use Demo Account" on the login page.

## 🏗️ Architecture & Design Decisions

### Authentication Flow
1. User enters credentials on login page
2. Credentials sent to ReqRes API (`POST /api/login`)
3. On success, token stored in localStorage with expiry timestamp
4. User redirected to dashboard
5. Token automatically attached to all API requests via interceptor
6. Token expiry checked on each request and periodically

### State Management
- React Context API for authentication state
- Component-level state for UI interactions
- Predictable unidirectional data flow

### API Layer
- Axios instance with centralized configuration
- Request interceptor: Attaches token, checks expiry
- Response interceptor: Handles errors globally
- Service modules for separation of concerns

### Security Considerations
- Token stored in localStorage (suitable for demo; consider httpOnly cookies for production)
- Token expiry handling prevents stale sessions
- Protected routes enforce authentication

## 📝 API Endpoints Used

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/users` | GET | Fetch users list |
| `/users/:id` | GET | Fetch single user |
| `/users` | POST | Create user (simulated) |
| `/users/:id` | PUT | Update user (simulated) |
| `/users/:id` | DELETE | Delete user (simulated) |

Data endpoints are from [JSONPlaceholder](https://jsonplaceholder.typicode.com/) - a free fake REST API.
Authentication is mocked locally to demonstrate the auth flow.

## 🎨 UI/UX Features

- **Dark Theme**: Modern space-inspired color palette
- **Typography**: Outfit font for UI, JetBrains Mono for data
- **Animations**: Smooth transitions and staggered reveals
- **Responsive**: Mobile-first approach with breakpoints
- **Accessibility**: Keyboard navigation, focus states

## 🧪 Testing the Application

### Login Flow
1. Navigate to `/login`
2. Enter demo credentials or click "Use Demo Account"
3. Submit form
4. Verify redirect to dashboard

### Protected Routes
1. Clear localStorage and refresh
2. Navigate to `/dashboard`
3. Verify redirect to `/login`

### API Error Handling
1. Disconnect network
2. Click refresh on dashboard
3. Verify error message with retry option

### Session Expiry
1. Login successfully
2. Wait for session timer (or manually clear token)
3. Verify automatic logout

## 📦 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^18.2.0 | UI library |
| react-dom | ^18.2.0 | React DOM rendering |
| react-router-dom | ^6.20.0 | Client-side routing |
| axios | ^1.6.2 | HTTP client |
| react-scripts | 5.0.1 | Build tooling |

## ⚙️ Configuration

Edit `src/config/environment.js` to modify:

```javascript
const config = {
  API_BASE_URL: 'https://reqres.in/api',
  TOKEN_EXPIRY_MINUTES: 30,
  // ...
};
```

## 📄 License

This project is created for assessment purposes.

---

**Author**: Senior Developer Assignment  
**API**: [ReqRes](https://reqres.in/)

