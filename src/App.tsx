import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import { useRouteTracking } from "@/lib/analytics";
import { Loader2 } from "lucide-react";

import { withAuthGuard } from "@/lib/auth/useUser";
import { ErrorBoundary } from "@/components/ErrorBoundary";

import { VapiWidgetProvider } from "@/lib/VapiWidgetContext";
import { VapiChatWidget } from "@/components/VapiChatWidget";

// Eager load Index for immediate LCP
import Index from "./pages/Index";

// Lazy load all other pages for code splitting
const NotFound = lazy(() => import("./pages/NotFound"));
const Start = lazy(() => import("./pages/Start"));
const SignupRedirect = lazy(() => import("./pages/SignupRedirect"));
const OnboardingRedirect = lazy(() => import("./pages/OnboardingRedirect"));
const OnboardingChat = lazy(() => import("./pages/OnboardingChat"));
const ProvisioningStatus = lazy(() => import("./pages/ProvisioningStatus"));
const SetupStatus = lazy(() => import("./pages/SetupStatus"));
const Sales = lazy(() => import("./pages/Sales"));
const FormPreview = lazy(() => import("./pages/FormPreview"));
const TrialFlowPreview = lazy(() => import("./pages/TrialFlowPreview"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const CustomerDashboard = lazy(() => import("./pages/CustomerDashboard"));
const AdminMonitoring = lazy(() => import("./pages/AdminMonitoring"));
const AdminUsers = lazy(() => import("./pages/AdminUsers"));
const AdminControl = lazy(() => import("./pages/AdminControl"));
const TeamManagement = lazy(() => import("./pages/TeamManagement"));
const TrialConfirmation = lazy(() => import("./pages/TrialConfirmation"));
const AuthLogin = lazy(() => import("./pages/AuthLogin"));
const AuthPassword = lazy(() => import("./pages/AuthPassword"));
const MagicCallback = lazy(() => import("./pages/MagicCallback"));
const StaffInvite = lazy(() => import("./pages/StaffInvite"));
const PasswordReset = lazy(() => import("./pages/PasswordReset"));
const SecuritySettings = lazy(() => import("./pages/SecuritySettings"));
const AuthCallback = lazy(() => import("./pages/AuthCallback"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const JobberIntegration = lazy(() => import("./pages/settings/integrations/JobberIntegration"));
const Plumbers = lazy(() => import("./pages/trades/Plumbers"));
const HVAC = lazy(() => import("./pages/trades/HVAC"));
const Electricians = lazy(() => import("./pages/trades/Electricians"));
const Roofing = lazy(() => import("./pages/trades/Roofing"));
const Handyman = lazy(() => import("./pages/trades/Handyman"));
const MissedCalls = lazy(() => import("./pages/MissedCalls"));
const Difference = lazy(() => import("./pages/Difference"));
const Pricing = lazy(() => import("./pages/Pricing"));
const Activation = lazy(() => import("./pages/Activation"));

// Resource Center pages
const ResourceHub = lazy(() => import("./pages/resources/ResourceHub"));
const HvacDispatcherScript = lazy(() => import("./pages/resources/HvacDispatcherScript"));
const PlumbingDispatcherScript = lazy(() => import("./pages/resources/PlumbingDispatcherScript"));
const ElectricianCallScript = lazy(() => import("./pages/resources/ElectricianCallScript"));
const HvacAfterHoursScript = lazy(() => import("./pages/resources/HvacAfterHoursScript"));
const HvacPriceShopperScript = lazy(() => import("./pages/resources/HvacPriceShopperScript"));
const HvacEmergencyTriage = lazy(() => import("./pages/resources/HvacEmergencyTriage"));
const BurstPipeCallScript = lazy(() => import("./pages/resources/BurstPipeCallScript"));
const SewerBackupCallScript = lazy(() => import("./pages/resources/SewerBackupCallScript"));
const DrainCleaningUpsellScript = lazy(() => import("./pages/resources/DrainCleaningUpsellScript"));
const ElectricalSafetyTriage = lazy(() => import("./pages/resources/ElectricalSafetyTriage"));
const PanelUpgradeBookingScript = lazy(() => import("./pages/resources/PanelUpgradeBookingScript"));
const PowerOutageCallScript = lazy(() => import("./pages/resources/PowerOutageCallScript"));
const MissedCallCalculator = lazy(() => import("./pages/resources/MissedCallCalculator"));
const AfterHoursCalculator = lazy(() => import("./pages/resources/AfterHoursCalculator"));
const ServicePricingCalculator = lazy(() => import("./pages/resources/ServicePricingCalculator"));
const AverageTicketPlanner = lazy(() => import("./pages/resources/AverageTicketPlanner"));

// CRM page
const CRM = lazy(() => import("./pages/CRM"));

// SEO landing pages
const ContractorAnsweringService = lazy(() => import("./pages/ContractorAnsweringService"));
const AfterHoursAnsweringService = lazy(() => import("./pages/AfterHoursAnsweringService"));
const MissedCallRecovery = lazy(() => import("./pages/MissedCallRecovery"));

// Comparison pages
const RingSnapVsRuby = lazy(() => import("./pages/compare/RingSnapVsRuby"));
const RingSnapVsSmithAi = lazy(() => import("./pages/compare/RingSnapVsSmithAi"));
const RingSnapVsGoodcall = lazy(() => import("./pages/compare/RingSnapVsGoodcall"));
const AiReceptionistVsLiveAnswering = lazy(() => import("./pages/compare/AiReceptionistVsLiveAnswering"));
const BestAiReceptionistHomeServices = lazy(() => import("./pages/compare/BestAiReceptionistHomeServices"));
const CompareLanding = lazy(() => import("./pages/compare/CompareLanding"));

const queryClient = new QueryClient();

const HashScrollHandler = () => {
  const { pathname, hash, key } = useLocation();
  // Re-run when the same #anchor is clicked again, but not on plain query changes.
  const anchorKey = hash ? key : "";

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const targetId = decodeURIComponent(hash.slice(1));
    // Sections such as the homepage live demo and ROI calculator are lazy-loaded,
    // so the target may not exist yet, and content above it can still be loading
    // and pushing it down. Keep looking for up to 4s, and keep the target in view
    // while the layout settles, unless the visitor starts scrolling themselves.
    const startedAt = Date.now();
    let lastTop: number | null = null;
    let stableTicks = 0;
    let corrections = 0;
    let cancelled = false;

    const stop = () => {
      cancelled = true;
    };
    const userEvents = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    userEvents.forEach((eventName) => window.addEventListener(eventName, stop, { once: true, passive: true }));

    const interval = window.setInterval(() => {
      if (cancelled || Date.now() - startedAt > 4000) {
        window.clearInterval(interval);
        return;
      }
      const target = document.getElementById(targetId);
      if (!target) return;

      const top = target.getBoundingClientRect().top;
      if (lastTop === null) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (Math.abs(top - lastTop) > 1) {
        // Still moving: the smooth scroll is running or content above is loading.
        stableTicks = 0;
      } else {
        const expectedTop = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
        if (Math.abs(top - expectedTop) > 4 && corrections < 5) {
          target.scrollIntoView({ behavior: "auto", block: "start" });
          corrections += 1;
          stableTicks = 0;
        } else if (++stableTicks >= 3) {
          window.clearInterval(interval);
        }
      }
      lastTop = top;
    }, 150);

    return () => {
      window.clearInterval(interval);
      userEvents.forEach((eventName) => window.removeEventListener(eventName, stop));
    };
  }, [pathname, hash, anchorKey]);

  return null;
};

// Tracks route changes for PostHog page_viewed events and session replay path management
const RouteTracker = () => {
  const { pathname } = useLocation();
  useRouteTracking(pathname);
  return null;
};

const ProtectedCustomerDashboard = withAuthGuard(CustomerDashboard);
const ProtectedAdminControl = withAuthGuard(AdminControl);
// OnboardingChat handles its own auth logic - supports both authenticated users
// and unauthenticated users with lead_id (two-step signup flow)

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <VapiWidgetProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <HashScrollHandler />
            <RouteTracker />
            <VapiChatWidget />
            <Suspense fallback={
              <div className="flex h-screen w-full items-center justify-center bg-background">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            }>
              <Routes>
                <Route path="/" element={<Index />} />
                {/* Canonical signup/onboarding flow */}
                <Route path="/start" element={<Start />} />
                <Route path="/onboarding-chat" element={<OnboardingChat />} />
                <Route path="/setup/assistant" element={<ProvisioningStatus />} />
                <Route path="/onboarding-status" element={<ProvisioningStatus />} />
                <Route path="/activation" element={<Activation />} />
                {/* <Route path="/setup-status" element={<SetupStatus />} /> */}

                {/* Legacy signup routes - redirect to canonical paths */}
                <Route path="/signup" element={<SignupRedirect />} />
                <Route path="/signup/form" element={<SignupRedirect />} />
                <Route path="/onboarding" element={<OnboardingRedirect />} />
                {/* Auth routes */}
                <Route path="/login" element={<AuthLogin />} />
                <Route path="/reset-password" element={<PasswordReset />} />
                <Route path="/auth/login" element={<AuthLogin />} />
                <Route path="/signin" element={<AuthLogin />} />
                <Route path="/auth/callback" element={<AuthCallback />} />
                <Route path="/auth/password" element={<AuthPassword />} />
                <Route path="/auth/magic-callback" element={<MagicCallback />} />
                <Route path="/auth/staff-invite" element={<StaffInvite />} />
                {/* Settings */}
                <Route path="/settings/security" element={<SecuritySettings />} />
                <Route path="/settings/integrations/jobber" element={<JobberIntegration />} />
                {/* App routes */}
                <Route path="/sales" element={<Sales />} />
                <Route path="/form-preview" element={<FormPreview />} />
                <Route path="/trial-preview" element={<TrialFlowPreview />} />
                <Route path="/salesdash" element={<Dashboard />} />
                <Route path="/dashboard" element={<ProtectedCustomerDashboard />} />
                <Route path="/dashboard/team" element={<TeamManagement />} />
                <Route path="/trial-confirmation" element={<TrialConfirmation />} />
                {/* Unified admin control center */}
                <Route path="/admin" element={<ProtectedAdminControl />} />
                {/* Legacy admin routes — redirect to new control center */}
                <Route path="/admin/monitoring" element={<Navigate to="/admin?tab=overview" replace />} />
                <Route path="/admin/users" element={<Navigate to="/admin?tab=staff" replace />} />
                {/* Dashboard tab redirects */}
                <Route path="/today" element={<Navigate to="/dashboard?tab=inbox" replace />} />
                <Route path="/overview" element={<Navigate to="/dashboard?tab=inbox" replace />} />
                <Route path="/calendar" element={<Navigate to="/dashboard?tab=schedule" replace />} />
                <Route path="/appointments" element={<Navigate to="/dashboard?tab=schedule" replace />} />
                {/* Legal pages */}
                <Route path="/privacy" element={<Privacy />} />
                <Route path="/terms" element={<Terms />} />
                {/* Trade-specific landing pages */}
                <Route path="/plumbers" element={<Plumbers />} />
                <Route path="/hvac" element={<HVAC />} />
                <Route path="/electricians" element={<Electricians />} />
                <Route path="/roofing" element={<Roofing />} />
                <Route path="/handyman" element={<Handyman />} />
                {/* Marketing landing pages */}
                <Route path="/difference" element={<Difference />} />
                <Route path="/pricing" element={<Pricing />} />
                {/* Resource Center */}
                <Route path="/resources" element={<ResourceHub />} />
                <Route path="/resources/hvac-dispatcher-script-template" element={<HvacDispatcherScript />} />
                <Route path="/resources/plumbing-dispatcher-script-template" element={<PlumbingDispatcherScript />} />
                <Route path="/resources/electrician-call-answering-script" element={<ElectricianCallScript />} />
                <Route path="/resources/hvac-after-hours-answering-script" element={<HvacAfterHoursScript />} />
                <Route path="/resources/hvac-price-shopper-phone-script" element={<HvacPriceShopperScript />} />
                <Route path="/resources/hvac-emergency-call-triage" element={<HvacEmergencyTriage />} />
                <Route path="/resources/burst-pipe-call-script" element={<BurstPipeCallScript />} />
                <Route path="/resources/sewer-backup-call-script" element={<SewerBackupCallScript />} />
                <Route path="/resources/drain-cleaning-upsell-script" element={<DrainCleaningUpsellScript />} />
                <Route path="/resources/electrical-safety-triage-questions" element={<ElectricalSafetyTriage />} />
                <Route path="/resources/panel-upgrade-booking-script" element={<PanelUpgradeBookingScript />} />
                <Route path="/resources/power-outage-call-script" element={<PowerOutageCallScript />} />
                <Route path="/resources/missed-call-revenue-calculator" element={<MissedCallCalculator />} />
                <Route path="/resources/after-hours-call-calculator" element={<AfterHoursCalculator />} />
                <Route path="/resources/service-pricing-calculator" element={<ServicePricingCalculator />} />
                <Route path="/resources/increase-average-ticket" element={<AverageTicketPlanner />} />
                {/* CRM page */}
                <Route path="/crm" element={<CRM />} />
                {/* Comparison pages */}
                <Route path="/compare" element={<CompareLanding />} />
                <Route path="/compare/ringsnap-vs-ruby" element={<RingSnapVsRuby />} />
                <Route path="/compare/ringsnap-vs-smith-ai" element={<RingSnapVsSmithAi />} />
                <Route path="/compare/ringsnap-vs-goodcall" element={<RingSnapVsGoodcall />} />
                <Route path="/compare/ai-receptionist-vs-live-answering" element={<AiReceptionistVsLiveAnswering />} />
                <Route path="/compare/best-ai-receptionist-home-services" element={<BestAiReceptionistHomeServices />} />
                {/* Marketing landing pages */}
                <Route path="/home-services-answering-service" element={<MissedCalls />} />
                <Route path="/missed-calls" element={<MissedCalls />} />
                {/* SEO landing pages */}
                <Route path="/contractor-answering-service" element={<ContractorAnsweringService />} />
                <Route path="/after-hours-answering-service" element={<AfterHoursAnsweringService />} />
                <Route path="/missed-call-recovery" element={<MissedCallRecovery />} />
                {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter >
        </VapiWidgetProvider>
      </TooltipProvider>
    </QueryClientProvider >
  </ErrorBoundary>
);

export default App;
