// All routes and screen components are defined here. This is the main entry point for the app's UI.
// Each Route maps a URL path to a screen component.

import { Routes, Route, Navigate } from "react-router-dom";
import AuthScreen from "./screens/AuthScreen";
import MapScreen from "./screens/MapScreen";
import StationScreen from "./screens/StationScreen";
import CheckoutScreen from "./screens/CheckoutScreen";
import TicketScreen from "./screens/TicketScreen";
import WalletScreen from "./screens/WalletScreen";
import ContributeScreen from "./screens/ContributeScreen";
import RewardsScreen from "./screens/RewardsScreen";
import useAppStore from "./store/useAppStore";

// ProtectedRoute — redirects to /auth if user is not logged in
// Wrap any screen that requires authentication with this
function ProtectedRoute({ children }) {
  const user = useAppStore((s) => s.user);

  if (!user) {
    // User not logged in — send them to auth screen
    return <Navigate to="/auth" replace />;
  }

  return children;
}

export default function App() {
  return (
    <Routes>
      {/* Default: redirect root to /auth */}
      <Route path="/" element={<Navigate to="/auth" replace />} />

      {/* Public route — no login needed */}
      <Route path="/auth" element={<AuthScreen />} />

      {/* Protected routes — must be logged in */}
      <Route path="/map" element={
        <ProtectedRoute><MapScreen /></ProtectedRoute>
      } />
      <Route path="/station" element={
        <ProtectedRoute><StationScreen /></ProtectedRoute>
      } />
      <Route path="/checkout" element={
        <ProtectedRoute><CheckoutScreen /></ProtectedRoute>
      } />
      <Route path="/ticket" element={
        <ProtectedRoute><TicketScreen /></ProtectedRoute>
      } />
      <Route path="/wallet" element={
        <ProtectedRoute><WalletScreen /></ProtectedRoute>
      } />
      <Route path="/contribute" element={
        <ProtectedRoute><ContributeScreen /></ProtectedRoute>
      } />
      <Route path="/rewards" element={
        <ProtectedRoute><RewardsScreen /></ProtectedRoute>
      } />

      {/* Catch-all: any unknown URL goes to auth */}
      <Route path="*" element={<Navigate to="/auth" replace />} />
    </Routes>
  );
}