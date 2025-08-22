// src/App.jsx
import React from "react";
import "./App.css";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";

import Homepage from "./pages/Homepage/homepage";
import Login from "./pages/login/login";
import Register from "./pages/register/register";
import Terms from "./pages/terms";
import Tip from "./pages/tipPage/TipPage";
import Payment from "./pages/payment/payment";
import Confirm from "./pages/confirmPage/confirmPage";

// If you already export Layout and RequireAuth from ./pages/layout/layout keep using them.
// If not, use the RequireAuth replacement I gave below.
import { Layout, RequireAuth } from "./pages/layout/layout";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        { path: "/", element: <Homepage /> },

        // public auth pages
        { path: "/login", element: <Login /> },
        { path: "/register", element: <Register /> },

        // magic link: point to login so the login page can consume ?token=...
        { path: "/auth/magic", element: <Login /> },

        // add any other public routes here
      ],
    },

    // Protected area (RequireAuth should be adjusted to allow reset_in_progress)
    {
      path: "/",
      element: <RequireAuth />,
      children: [
        { path: "tip", element: <Tip /> },
        { path: "terms", element: <Terms /> },
        { path: "pay", element: <Payment /> },
        { path: "confirm", element: <Confirm /> },
      ],
    },

    // fallback: redirect unknown URLs to login
    { path: "*", element: <Navigate to="/login" replace /> },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
