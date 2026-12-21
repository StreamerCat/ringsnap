import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "127.0.0.1",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Hidden source maps: emit .map files for Sentry upload but omit the
    // //# sourceMappingURL comment from served JS to reduce CDN/browser overhead.
    sourcemap: 'hidden',
    rollupOptions: {
      output: {
        // Function form on purpose. The object form pulled shared helpers
        // (clsx, react, @stripe/stripe-js) into feature chunks, which made the
        // entry statically import charts, stripe and analytics on every page
        // and injected js.stripe.com on the homepage. Recharts, Stripe, Vapi,
        // PostHog and Sentry now split naturally along React.lazy routes and
        // dynamic imports.
        manualChunks(id: string) {
          if (!id.includes('node_modules')) return undefined;
          // Core React runtime — always needed
          if (/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler)\//.test(id)) {
            return 'vendor';
          }
          // Only Radix primitives mounted at app root (Toaster, TooltipProvider).
          if (/node_modules\/@radix-ui\/react-(toast|tooltip)\//.test(id)) {
            return 'ui';
          }
          return undefined;
        },
        // Include source maps in separate files (not inline) for Sentry upload
        sourcemapExcludeSources: false,
      },
    },
  },
}));
