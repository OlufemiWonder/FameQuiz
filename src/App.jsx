import {useState, useEffect} from "react";
import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import {supabase} from "./lib/supabaseClient";

import LandingPage from "./components/pages/LandingPage";
import Login from "./components/pages/Login";
import Signup from "./components/pages/Signup";
import Dashboard from "./components/pages/Dashboard";

// Subject Specific Pages
import MathDashboard from "./components/pages/subjects/Math/MathDashboard";
import MathQuiz from "./components/pages/subjects/Math/MathQuiz";
import PhysicsDashboard from "./components/pages/subjects/Physics/PhysicsDashboard";
import PhysicsQuiz from "./components/pages/subjects/Physics/PhysicsQuiz";
import EnglishDashboard from "./components/pages/subjects/English/EnglishDashboard";
import EnglishQuiz from "./components/pages/subjects/English/EnglishQuiz";
import ChemistryDashboard from "./components/pages/subjects/Chemistry/ChemistryDashboard";
import ChemistryQuiz from "./components/pages/subjects/Chemistry/ChemistryQuiz";
import TechnicalDrawingDashboard from "./components/pages/subjects/TechnicalDrawing/TechnicalDrawingDashboard";
import TechnicalDrawingQuiz from "./components/pages/subjects/TechnicalDrawing/TechnicalDrawingQuiz";
import ResultPage from "./components/pages/ResultPage";

import Appheader from "./components/organisms/header/header";

// Wraps routes that require the user to be logged in.
// If not authenticated, redirects to /login.
function ProtectedRoute({isAuthenticated, children}) {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check active sessions and sets the session
    supabase.auth.getSession().then(({data: {session}}) => {
      setSession(session);
      setLoading(false);
    });

    // Listen for changes on auth state (logged in, signed out, etc.)
    const {
      data: {subscription},
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-brand-surface flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-brand-primary"></div>
      </div>
    );
  }

  const isAuthenticated = !!session;
  const userName = session?.user?.user_metadata?.full_name || "Scholar";

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/result" element={<ResultPage />} /> {/* Added route */}
        {/* Protected Routes */}
        <Route
          path="/home"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <Dashboard userName={userName} />
              <Appheader />
            </ProtectedRoute>
          }
        />
        {/* Math Routes */}
        <Route
          path="/math-dashboard"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <MathDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/math-quiz"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <MathQuiz />
            </ProtectedRoute>
          }
        />
        {/* Physics Routes */}
        <Route
          path="/physics-dashboard"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <PhysicsDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/physics-quiz"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <PhysicsQuiz />
            </ProtectedRoute>
          }
        />
        {/* English Routes */}
        <Route
          path="/english-dashboard"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <EnglishDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/english-quiz"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <EnglishQuiz />
            </ProtectedRoute>
          }
        />
        {/* Chemistry Routes */}
        <Route
          path="/chemistry-dashboard"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <ChemistryDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/chemistry-quiz"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <ChemistryQuiz />
            </ProtectedRoute>
          }
        />
        {/* Technical Drawing Routes */}
        <Route
          path="/technical-dashboard"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <TechnicalDrawingDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/technical-quiz"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <TechnicalDrawingQuiz />
            </ProtectedRoute>
          }
        />
        {/* Fallback: redirect unknown paths to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
