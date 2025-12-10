# Cards Store - Frontend

Welcome! This is the frontend of the Cards Store application. It's a sleek React app that handles user signup, a 3-step onboarding flow, and lets users manage their card collection. The UI is clean, responsive, and pretty straightforward to use.

## What This App Does

Here's the whole user journey:

1. **Sign up or Log in** - Users create an account or log in with existing credentials
2. **Fill in Basic Info** - Name, date of birth, and address
3. **Verify OTP** - Enter a verification code (it's `123456` for testing, by the way)
4. **Add Cards** - Users can add their card details (card number, expiry date, CVV)
5. **Dashboard** - View all saved cards and profile info in one place

The app automatically routes you to the right place based on where you are in the onboarding process. Pretty smart, right?

## What's Under the Hood?

This frontend uses modern React and some really nice libraries:

### Core Technologies
- **React** (v19.2.0) - The latest and greatest
- **React Router DOM** (v7.10.1) - For smooth navigation between pages
- **Vite** (v7.2.4) - Super fast build tool, makes development a breeze
- **Redux Toolkit** (v2.11.1) - State management for auth and user data
- **Axios** (v1.13.2) - Handles all API calls to the backend

### UI & Styling
- **Tailwind CSS** (v4.1.17) - Utility-first CSS framework
- **shadcn/ui components** - Pre-built, accessible UI components
- **Lucide React** (v0.556.0) - Beautiful icons
- **class-variance-authority** & **clsx** - For dynamic class management

### Dev Tools
- **ESLint** - Keeps code clean and consistent
- **PostCSS** & **Autoprefixer** - CSS processing
- **pnpm** (v10.25.0) - Fast, disk-efficient package manager

## Getting Started

Let's get you up and running!

### Prerequisites

Make sure you have:
- **Node.js** (v16 or higher)
- **pnpm** (v10.25.0 or higher) - This project uses pnpm specifically
- **Backend running** - The backend API needs to be up and running on port 5000

### Installation Steps

1. **Navigate to the frontend folder**:
   ```bash
   cd cards-store/frontend
   ```

2. **Install all dependencies**:
   ```bash
   pnpm install
   ```
   
   This might take a minute or two, pnpm is downloading all the good stuff.

3. **Set up environment variables**:
   
   Copy the example file:
   ```bash
   cp .env.example .env
   ```
   
   Then open `.env` and make sure it looks like this:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
   
   If your backend is running on a different port, update this URL accordingly.

4. **Start the development server**:
   ```bash
   pnpm dev
   ```
   
   The app should open automatically at `http://localhost:5173/`. If it doesn't, just open that URL in your browser.

5. **You're all set!** 🎉

### Building for Production

When you're ready to deploy:

```bash
pnpm build
```

This creates an optimized production build in the `dist/` folder. You can preview it locally:

```bash
pnpm preview
```

## Project Structure

Here's how the code is organized:

```
frontend/
├── src/
│   ├── main.jsx                 # App entry point
│   ├── App.jsx                  # Main app component with routing
│   ├── index.css                # Global styles
│   ├── pages/
│   │   ├── Signup.jsx          # User registration page
│   │   ├── Login.jsx           # Login page
│   │   ├── BasicInfo.jsx       # Step 1: Basic information form
│   │   ├── VerifyOTP.jsx       # Step 2: OTP verification
│   │   ├── AddCard.jsx         # Step 3: Add card details
│   │   └── Dashboard.jsx       # Main dashboard with all cards
│   ├── components/
│   │   ├── ProtectedRoute.jsx  # Auth guard for private routes
│   │   └── ui/                 # shadcn/ui components
│   │       ├── button.jsx
│   │       ├── card.jsx
│   │       ├── dialog.jsx
│   │       ├── input.jsx
│   │       └── label.jsx
│   ├── services/
│   │   └── api.js              # All API calls to backend
│   ├── store/
│   │   ├── index.js            # Redux store configuration
│   │   └── slices/
│   │       └── authSlice.js    # Auth state management
│   ├── lib/
│   │   └── utils.js            # Utility functions (mostly for classnames)
│   └── assets/                 # Images, icons, etc.
├── public/                      # Static assets
├── .env                        # Environment variables
├── .env.example                # Example env file
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS config
├── postcss.config.js           # PostCSS config
├── eslint.config.js            # ESLint rules
└── package.json                # Dependencies and scripts
```

## Available Commands

- `pnpm dev` - Start development server (hot reload enabled)
- `pnpm build` - Create production build
- `pnpm preview` - Preview production build locally
- `pnpm lint` - Run ESLint to check for code issues

## How Authentication Works

The app uses JWT tokens for authentication:

1. When you log in, the backend sends a JWT token
2. The token is stored in `localStorage`
3. Axios automatically adds the token to all API requests
4. If the token expires or is invalid, you're redirected to login
5. Redux keeps track of the current user's state

## Protected Routes

The app has smart routing based on user status:

- **Not logged in?** → You see the Signup/Login page
- **Logged in but no basic info?** → Redirected to BasicInfo page
- **Basic info done but not verified?** → VerifyOTP page
- **Verified but no cards?** → AddCard page
- **Everything done?** → Dashboard with all your cards

You can't skip steps or access pages you shouldn't see. The `ProtectedRoute` component handles all of this.

## API Integration

All API calls are centralized in `src/services/api.js`:

- **Auth APIs**: `signup()`, `login()`
- **User APIs**: `getUserProfile()`, `updateBasicInfo()`, `verifyOtp()`, `addCard()`, `getUserCards()`

The axios instance automatically:
- Adds the base URL from environment variables
- Includes the JWT token in request headers
- Handles errors consistently

## Styling

The app uses Tailwind CSS for styling:

- **Responsive design** works on mobile, tablet, and desktop
- **shadcn/ui components** provide a consistent, accessible UI
- **Custom color scheme** is defined in `tailwind.config.js`
- **Dark mode ready** (though not currently implemented)

## Environment Variables

- **VITE_API_URL**: The backend API URL (required)
  - Default: `http://localhost:5000/api`
  - In Vite, all env variables must be prefixed with `VITE_`

## Testing the App

Here's a quick test flow:

1. **Signup**: Create an account (email, password)
2. **Login**: Log in with those credentials
3. **Basic Info**: Enter name, DOB (use date picker), and address
4. **OTP**: Enter `123456` (hardcoded for testing)
5. **Add Card**: Add a card (card number, expiry like `12/25`, CVV)
6. **Dashboard**: See your card and profile info

You can add multiple cards and they'll all show up on the dashboard!

## Common Issues & Solutions

**Vite not starting?**
- Check if port 5173 is already in use
- Try `pnpm dev --host` to expose it on your network

**API calls failing?**
- Make sure the backend is running on port 5000
- Check the `VITE_API_URL` in your `.env` file
- Open browser dev tools and check the Network tab for error details

**Components not styled properly?**
- Clear your browser cache
- Try `pnpm build` and `pnpm preview` to test the production build

**CORS errors?**
- The backend needs to allow `http://localhost:5173` in its CORS settings
- Check the backend's `.env` file for `FRONTEND_URL`

## What's Not Included

This is a learning project, so some features you'd see in production apps aren't here:

- Form validation libraries (like Formik or React Hook Form)
- Comprehensive error boundaries
- Loading states for all operations
- Proper card number validation (Luhn algorithm)
- Unit tests or E2E tests
- Accessibility improvements (ARIA labels, keyboard navigation)
- Actual email-based OTP system
- Password strength meter
- Remember me functionality
- Card editing/deletion features

## Deployment

The project includes a `vercel.json` config for Vercel deployment:

```bash
# Deploy to Vercel
vercel deploy
```

Just make sure to set the `VITE_API_URL` environment variable in your Vercel project settings to point to your deployed backend.

## Tech Stack Summary

| Category | Technology |
|----------|-----------|
| **Framework** | React 19.2.0 |
| **Build Tool** | Vite 7.2.4 |
| **State Management** | Redux Toolkit 2.11.1 |
| **Routing** | React Router DOM 7.10.1 |
| **HTTP Client** | Axios 1.13.2 |
| **Styling** | Tailwind CSS 4.1.17 |
| **UI Components** | shadcn/ui |
| **Icons** | Lucide React |
| **Package Manager** | pnpm 10.25.0 |

## Need Help?

- Check the browser console for errors
- Look at the Network tab in DevTools to see API requests/responses
- Make sure the backend is running and accessible
- Verify your environment variables are set correctly

Happy coding! If something's not working, double-check the setup steps and make sure both frontend and backend are running. 🚀

