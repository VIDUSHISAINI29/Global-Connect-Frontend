import React from "react";
import { Provider } from "react-redux";
import { store } from "./store/store";
import { AppLayout } from "./components/layout/AppLayout";
import { AuthWrapper } from "./components/auth/AuthWrapper";
import { Toaster } from "./components/ui/sonner";
import { useAppSelector } from "./hooks/redux";

function AppContent() {
  // const { isAuthenticated } = useAppSelector(
  //   (state) => state.auth,
  // );
  const isAuthenticated = true; // Temporarily hardcoded to true for development

  return (
    <div className="font-sans min-h-screen bg-background">
      {isAuthenticated ? (
        <AppLayout />
      ) : (
        <AuthWrapper onAuthSuccess={() => {}} />
      )}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "rgba(255, 255, 255, 0.95)",
            border: "1px solid rgba(226, 232, 240, 0.6)",
            borderRadius: "12px",
            fontSize: "14px",
            backdropFilter: "blur(10px)",
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}