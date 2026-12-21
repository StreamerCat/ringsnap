import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import { initAnalytics } from "./lib/analytics";
import App from "./App.tsx";
import "./index.css";

// Initialize PostHog analytics (non-blocking, additive alongside Sentry)
// No-op if VITE_POSTHOG_KEY is not set
initAnalytics();

try {
  const rootElement = document.getElementById("root");
  if (!rootElement) {
    throw new Error("Root element not found");
  }

  createRoot(rootElement).render(
    <StrictMode>
      <HelmetProvider>
        <App />
      </HelmetProvider>
    </StrictMode>
  );

  // Defer Sentry initialization until after first render. Use requestIdleCallback if available
  // (with a 2s timeout fallback), otherwise use setTimeout to ensure it runs after React paint.
  const loadSentry = () => {
    import("./lib/sentry-init")
      .then(({ initSentry }) => initSentry())
      .catch((error) => console.error("Failed to load Sentry:", error));
  };
  if ('requestIdleCallback' in window) {
    (requestIdleCallback as any)(loadSentry, { timeout: 2000 });
  } else {
    setTimeout(loadSentry, 0);
  }
} catch (error) {
  console.error("Failed to render app:", error);
  // Show a visible error message in the DOM
  const rootElement = document.getElementById("root");
  if (rootElement) {
    rootElement.innerHTML = `
      <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; padding: 20px; font-family: system-ui, -apple-system, sans-serif; background: linear-gradient(to bottom, #ffffff, #f3f4f6);">
        <div style="max-width: 600px; text-align: center;">
          <h1 style="color: #dc2626; font-size: 24px; margin-bottom: 16px;">⚠️ Application Error</h1>
          <p style="color: #374151; margin-bottom: 24px;">The application failed to start. Check the browser console for details.</p>
        </div>
      </div>
    `;
  }
}
