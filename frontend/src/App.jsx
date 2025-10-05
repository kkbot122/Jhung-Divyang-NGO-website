import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";
import NGOLandingPage from "./pages/NGOLandingPage";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Donate from "./pages/Donate";
import Volunteer from "./pages/Volunteer";
import Campaigns from "./pages/Campaigns";
import UserProfile from "./pages/UserProfile";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Auth />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/Landing" element={<NGOLandingPage />} />
        {/* Protected Routes */}
        <Route 
          path="/Dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/donate" 
          element={
            <ProtectedRoute>
              <Donate />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/volunteer" 
          element={
            <ProtectedRoute>
              <Volunteer />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/campaign" 
          element={
            <ProtectedRoute>
              <Campaigns />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/User" 
          element={
            <ProtectedRoute>
              <UserProfile />
            </ProtectedRoute>
          } 
        />
        {/* Redirect any unknown routes to landing page */}
        <Route path="*" element={<Navigate to="/Landing" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
