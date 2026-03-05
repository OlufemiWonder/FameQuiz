import {useState} from "react";
import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";

import LandingPage from "./components/pages/LandingPage";
import Login from "./components/pages/Login";
import Signup from "./components/pages/Signup";
import Dashboard from "./components/pages/Dashboard";
import QuizPage from "./components/pages/QuizPage";
import SubjectOverview from "./components/pages/SubjectOverview";

// Wraps routes that require the user to be logged in.
// If not authenticated, redirects to /login.
function ProtectedRoute({isAuthenticated, children}) {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState("");

  const handleLogin = (name) => {
    setUserName(name || "Scholar");
    setIsAuthenticated(true);
  };
  const handleSignup = (name) => {
    setUserName(name || "Scholar");
    setIsAuthenticated(true);
  };

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<Signup onSignup={handleSignup} />} />

        {/* Protected Routes */}
        <Route
          path="/home"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <Dashboard userName={userName} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/quiz"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <QuizPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/subject-overview"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <SubjectOverview />
            </ProtectedRoute>
          }
        />

        {/* Fallback: redirect unknown paths to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
