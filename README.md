# Cards Store Frontend

React-based frontend application for the Cards Store assignment with complete 3-step onboarding flow.

## Features

- ✅ **Authentication**: Signup and Login with JWT tokens
- ✅ **3-Step Onboarding**:
  1. Basic Information (Name, DOB, Address)
  2. OTP Verification (fixed OTP: 123456)
  3. Add Card (Card number, expiry)
- ✅ **Dashboard**: View all saved cards
- ✅ **Protected Routes**: Automatic navigation based on user status
- ✅ **Clean UI**: Built with Tailwind CSS and shadcn/ui components

## Tech Stack

- **React** 19.2.0
- **React Router DOM** 7.10.1
- **Axios** for API calls
- **Tailwind CSS** 4.1.17 with @tailwindcss/postcss
- **shadcn/ui** components (Button, Input, Card, Label)
- **Lucide React** for icons
- **Vite** 7.2.7 as build tool

## Setup Instructions

### 1. Install Dependencies

```bash
cd frontend
pnpm install
```

### 2. Configure Environment

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start Development Server

```bash
pnpm dev
```

The application will start at http://localhost:5173/

## Available Scripts

- `pnpm dev`: Start development server
- `pnpm build`: Build for production
- `pnpm preview`: Preview production build
- `pnpm lint`: Run ESLint

## User Flow

1. **Signup/Login** → User creates account or logs in
2. **Basic Info** → User fills name, DOB, and address
3. **Verify OTP** → User enters OTP (123456 for testing)
4. **Add Card** → User adds card details (optional, can skip)
5. **Dashboard** → User views all saved cards and account info

## API Endpoints Used

- `POST /auth/signup` - User registration
- `POST /auth/login` - User login
- `GET /user/profile` - Get user profile
- `POST /user/basic` - Update basic information
- `POST /user/verify` - Verify OTP
- `POST /user/cards` - Add new card
- `GET /user/cards` - Get user's cards

## Notes

- OTP is fixed at `123456` for testing purposes
- Backend must be running on http://localhost:5000
- All forms include validation and error handling
# assignment-dec2025-web
