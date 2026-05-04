import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider, useAuth } from "./hooks/useAuth";
import AppLayout from "./components/Shared/AppLayout";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import DocumentsPage from "./pages/DocumentsPage";
import HistoryPage from "./pages/HistoryPage";
import SharePage from "./pages/SharePage";
import FavoritesPage from "./pages/FavoritesPage";
import ChartsPage from "./pages/ChartsPage";
import ContactPage from "./pages/ContactPage";
import AboutPage from "./pages/AboutPage";
import SharedViewPage from "./pages/SharedViewPage";

const ProtectedRoute = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/auth" replace />;
  return children;
};

const PublicRoute = ({ children }) => {
  const { user } = useAuth();
  if (user) return <Navigate to="/" replace />;
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/auth"
        element={
          <PublicRoute>
            <AuthPage />
          </PublicRoute>
        }
      />
      <Route path="/shared/:token" element={<SharedViewPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="documents" element={<DocumentsPage />} />
        <Route path="history" element={<HistoryPage />} />
        <Route path="share" element={<SharePage />} />
        <Route path="favorites" element={<FavoritesPage />} />
        <Route path="charts" element={<ChartsPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="about" element={<AboutPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#16162a",
              color: "#e8e8f0",
              border: "1px solid #2a2a4a",
              fontFamily: "'Satoshi', sans-serif",
              fontSize: "14px",
            },
            success: {
              iconTheme: { primary: "#10b981", secondary: "#16162a" },
            },
            error: {
              iconTheme: { primary: "#ef4444", secondary: "#16162a" },
            },
          }}
        />
      </BrowserRouter>
    </AuthProvider>
  );
}
