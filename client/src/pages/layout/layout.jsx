// src/pages/layout/layout.jsx
import "./layout.css";
import Navbar from "../../components/navbar/navbar.jsx";
import { Outlet, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/authcontext.jsx";

/**
 * Public layout used for pages that can be shown to everyone
 */
function Layout() {
  return (
    <div className="layout">
      <div className="navbar">
        <Navbar />
      </div>
      <div className="content">
        <Outlet />
      </div>
    </div>
  );
}

/**
 * RequireAuth - guard for protected routes.
 * - waits for auth check (loading)
 * - respects reset-in-progress sessions
 * - uses declarative <Navigate /> instead of calling navigate() during render
 */
function RequireAuth() {
  const { currentUser, loading } = useContext(AuthContext);

  // If a magic-link reset is in progress, allow current route (login) to render
  const resetInProgress = sessionStorage.getItem("reset_in_progress") === "1";

  // While we're checking auth, render nothing (or a spinner) to avoid flash
  if (loading) {
    // you can return a spinner component here if you have one
    return null;
  }

  if (resetInProgress) {
    return <Outlet />;
  }

  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }

  // authenticated -> render protected layout + nested routes
  return (
    <div className="layout">
      <div className="navbar">
        <Navbar />
      </div>
      <div className="content">
        <Outlet />
      </div>
    </div>
  );
}

export { Layout, RequireAuth };
