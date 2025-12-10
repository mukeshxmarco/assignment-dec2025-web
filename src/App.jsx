import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Provider, useSelector, useDispatch } from 'react-redux';
import store from './store';
import { setUser, setLoading } from './store/slices/authSlice';
import { getUserProfile } from './services/api';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Signup from './pages/Signup';
import Login from './pages/Login';
import BasicInfo from './pages/BasicInfo';
import VerifyOTP from './pages/VerifyOTP';
import AddCard from './pages/AddCard';
import Dashboard from './pages/Dashboard';

function AppRoutes() {
  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state.auth);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      dispatch(setLoading(true));
      getUserProfile()
        .then((response) => {
          dispatch(setUser(response.data.data.user));
        })
        .catch(() => {
          localStorage.removeItem('token');
          dispatch(setLoading(false));
        });
    }
  }, [dispatch]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          user ? (
            !user.dob || !user.address ? (
              <Navigate to="/basic-info" replace />
            ) : !user.isVerified ? (
              <Navigate to="/verify-otp" replace />
            ) : (
              <Navigate to="/dashboard" replace />
            )
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />
      
      <Route
        path="/signup"
        element={user ? <Navigate to="/" replace /> : <Signup />}
      />
      
      <Route
        path="/login"
        element={user ? <Navigate to="/" replace /> : <Login />}
      />
      
      <Route
        path="/basic-info"
        element={
          <ProtectedRoute>
            <BasicInfo />
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/verify-otp"
        element={
          <ProtectedRoute>
            <VerifyOTP />
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/add-card"
        element={
          <ProtectedRoute>
            <AddCard />
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <Provider store={store}>
      <Router>
        <AppRoutes />
      </Router>
    </Provider>
  );
}

export default App;
