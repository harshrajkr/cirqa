import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Landing } from "./pages/Landing";
import { Apply } from "./pages/Apply";
import { Dashboard } from "./pages/Dashboard";
import { AdminAuth } from "./pages/AdminAuth";
import { AdminDashboard } from "./pages/AdminDashboard";
import { AdminAppDetail } from "./pages/AdminAppDetail";
import { Login } from "./pages/Login";
import { useState, useEffect } from "react";
import { ErrorToast } from "./components/ErrorToast";
import { triggerError } from "./lib/error";

export { triggerError };

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

const AuthOnlyRoute = ({ children }: { children: JSX.Element }) => {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  return !isLoggedIn ? children : <Navigate to="/dashboard" replace />;
};

export default function App() {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const handleError = (e: any) => setErrorMessage(e.detail);
    window.addEventListener('global-error', handleError);
    return () => window.removeEventListener('global-error', handleError);
  }, []);

  return (
    <BrowserRouter>
      <ErrorToast message={errorMessage} onClose={() => setErrorMessage(null)} />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
          <Route path="apply" element={<Apply />} />
          <Route path="login" element={<AuthOnlyRoute><Login /></AuthOnlyRoute>} />
          <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="admin" element={<AdminAuth />} />
          <Route path="admin/dashboard" element={<AdminDashboard />} />
          <Route path="admin/application/:id" element={<AdminAppDetail />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
