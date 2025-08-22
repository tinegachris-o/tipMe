// src/context/authcontext.jsx
import { createContext, useEffect, useState } from "react";
import apiRequest from "../../utilis/axios"; // adjust path if your util path is different

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  // start unauthenticated; we'll populate after verifying cookie with backend
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true); // whether we're checking auth state

  const updateUser = (data) => {
    setCurrentUser(data);
  };

  useEffect(() => {
    const runCheck = async () => {
      try {
        // If a reset is in progress (set by your login component) OR a magic token is in the URL,
        // we must NOT auto-validate the cookie right now because magicLogin sets the cookie
        // then expects the reset flow to complete on the same page.
        const resetInProgress =
          sessionStorage.getItem("reset_in_progress") === "1";
        const urlParams = new URLSearchParams(window.location.search);
        const hasTokenInUrl = !!urlParams.get("token");

        if (resetInProgress || hasTokenInUrl) {
          // Skip fetching user; keep currentUser null and mark loading done.
          setCurrentUser(null);
          setLoading(false);
          return;
        }

        // Normal path: verify cookie/session with backend
        const res = await apiRequest.get("/workers/auth/me", {
          withCredentials: true,
        });

        // backend should return the current user (adapt to your response shape)
        const user = res.data?.user || res.data?.worker || res.data;
        setCurrentUser(user || null);
      } catch (err) {
        // not authenticated or server error -> treat as logged out
        setCurrentUser(null);
      } finally {
        setLoading(false);
      }
    };

    runCheck();
  }, []);

  // optional: persist to localStorage for UX only (but keep currentUser authoritative)
  useEffect(() => {
    if (currentUser === null) {
      localStorage.removeItem("user");
    } else {
      localStorage.setItem("user", JSON.stringify(currentUser));
    }
  }, [currentUser]);

  return (
    <AuthContext.Provider value={{ currentUser, updateUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
