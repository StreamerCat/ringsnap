import { Helmet } from "react-helmet-async";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ContractorHero } from "@/components/ContractorHero";
import { Reveal } from "@/components/Reveal";
import { TestimonialMetricsStrip } from "@/components/TestimonialMetricsStrip";
import { NextStepsStrip } from "@/components/NextStepsStrip";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { SiteHeader } from "@/components/SiteHeader";
import { trackFunnelEvent, trackPageLoad } from "@/lib/sentry-tracking";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileText, Calculator, Thermometer, Wrench, Zap, Home, Hammer } from "lucide-react";

const CallValueCalculator = lazy(() => import("@/components/CallValueCalculator").then(m => ({ default: m.CallValueCalculator })));
const SolutionDemo = lazy(() => import("@/components/SolutionDemo").then(m => ({ default: m.SolutionDemo })));
const CompetitorComparison = lazy(() => import("@/components/CompetitorComparison").then(m => ({ default: m.CompetitorComparison })));
const ContractorTestimonials = lazy(() => import("@/components/ContractorTestimonials").then(m => ({ default: m.ContractorTestimonials })));
import { PricingTeaserCard } from "@/components/PricingTeaserCard";

const ContractorFooter = lazy(() => import("@/components/ContractorFooter").then(m => ({ default: m.ContractorFooter })));
const MobileFooterCTA = lazy(() => import("@/components/MobileFooterCTA").then(m => ({ default: m.MobileFooterCTA })));

const LAZY_SECTION_HASHES = ["#live-demo", "#roi-calculator"];

const Index = () => {
  const belowTheFoldRef = useRef<HTMLDivElement | null>(null);
  const { hash } = useLocation();
  // Links like /#live-demo and /#roi-calculator point at lazy sections, so load
  // them straight away when the URL asks for one; otherwise wait for the scroll.
  const [isBelowTheFoldVisible, setIsBelowTheFoldVisible] = useState(() => LAZY_SECTION_HASHES.includes(hash));
  useEffect(() => {
    if (LAZY_SECTION_HASHES.includes(hash)) {
      setIsBelowTheFoldVisible(true);
    }
  }, [hash]);

  // Track landing page view for funnel analytics (Sentry + PostHog)
  useEffect(() => {
    trackPageLoad('Index');
    trackFunnelEvent('landing_page_view');
    // PostHog: page_viewed fired by RouteTracker; capture landing-specific event
  }, []);

  useEffect(() => {
    if (isBelowTheFoldVisible) {
      return;
    }

    const section = belowTheFoldRef.current;
    if (!section) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsBelowTheFoldVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [isBelowTheFoldVisible]);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "AI receptionist and answering service",
    "provider": { "@type": "Organization", "name": "RingSnap", "url": "https://getringsnap.com" },
    "areaServed": "US",
    "name": "RingSnap - Virtual Receptionist for Contractors",
    "description": "Human-sounding virtual receptionist that answers calls 24/7, books jobs automatically, and connects with customers warmly. Made for plumbers, HVAC, electrical, and roofing contractors.",
    "offers": [
      {
        "@type": "Offer",
        "name": "Night & Weekend Plan",
        "price": "59",
        "priceCurrency": "USD",
        "priceValidUntil": "2027-12-31",
        "availability": "https://schema.org/InStock"
      },
      {
        "@type": "Offer",
        "name": "Lite Plan",
        "price": "129",
        "priceCurrency": "USD",
        "priceValidUntil": "2027-12-31",
        "availability": "https://schema.org/InStock"
      },
      {
        "@type": "Offer",
        "name": "Core Plan",
        "price": "229",
        "priceCurrency": "USD",
        "priceValidUntil": "2027-12-31",
        "availability": "https://schema.org/InStock"
      },
      {
        "@type": "Offer",
        "name": "Pro Plan",
        "price": "449",
        "priceCurrency": "USD",
        "priceValidUntil": "2027-12-31",
        "availability": "https://schema.org/InStock"
      }
    ],
    "image": "https://getringsnap.com/android-chrome-512x512.png",
    "featureList": [
      "Answers in under 1 second",
      "Books appointments automatically",
      "24/7/365 availability",
      "Multi-language support",
      "Emergency call routing",
      "Full call logs and transcripts",
      "10-minute setup"
    ]
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "RingSnap",
    "alternateName": "RingSnap Answering Service",
    "description": "Virtual answering service built for contractors. Never miss a call, book more jobs.",
    "url": "https://getringsnap.com",
    "logo": "https://getringsnap.com/RS_logo_color.svg",
    "slogan": "Built to book jobs",
    "sameAs": [
      "https://www.linkedin.com/company/ringsnap"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "RingSnap",
    "url": "https://getringsnap.com"
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "RingSnap", "item": "https://getringsnap.com/" }
    ]
  };

  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Will my customers know it's not a real person?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. Our system uses advanced voice technology that sounds professional and natural. Callers get a fast, helpful answer every time. We offer branded voice options on Core and Pro plans."
        }
      },
      {
        "@type": "Question",
        "name": "What happens when there's a real emergency at 2am?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Life-threatening emergencies are always transferred to you immediately (typically in under 5 seconds). The system provides full context of the situation before transfer so you know exactly what you're walking into."
        }
      },
      {
        "@type": "Question",
        "name": "My customers speak Spanish. Will that be a problem?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Core and Pro plans include multi-language support. The Agent seamlessly switches between English and Spanish based on the customer's preference."
        }
      },
      {
        "@type": "Question",
        "name": "Do I have to change anything about how I currently answer calls?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "No. You keep your existing phone number. Setup takes about 10 minutes—just forward your number to your RingSnap Agent."
        }
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>AI Receptionist for Contractors | 24/7 Call Answering | RingSnap</title>
        <meta
          name="description"
          content="Stop missing calls. RingSnap's AI receptionist answers every call for HVAC, plumbing, electrical, and roofing contractors — 24/7, after hours, in under 2 rings. Try free for 3 days."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://getringsnap.com/" />

        {/* Open Graph */}
        <meta property="og:title" content="AI Receptionist for Contractors | RingSnap" />
        <meta property="og:description" content="Stop missing calls. RingSnap answers every call for HVAC, plumbing, electrical, and roofing contractors — 24/7, after hours, in under 2 rings." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://getringsnap.com/" />
        <meta property="og:image" content="https://getringsnap.com/og-image-1200x630.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:site_name" content="RingSnap" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Receptionist for Contractors | RingSnap" />
        <meta name="twitter:description" content="Stop missing calls. RingSnap answers every call for HVAC, plumbing, electrical, and roofing contractors — 24/7, after hours." />
        <meta name="twitter:image" content="https://getringsnap.com/og-image-1200x630.png" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(websiteSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqStructuredData)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>

      <SiteHeader />
      <main className="pb-[calc(5rem+var(--safe-bottom))] md:pb-0 pt-14">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-lg focus:shadow-lg"
        >
          Skip to main content
        </a>
        <ContractorHero />
        <TestimonialMetricsStrip />

        <div id="main-content" ref={belowTheFoldRef}>
          <ErrorBoundary>
            <Suspense fallback={<div className="w-full h-64 flex items-center justify-center" aria-busy="true"><div className="animate-pulse text-muted-foreground">Loading...</div></div>}>
              {isBelowTheFoldVisible ? (
                <>
                  <ContractorTestimonials />
                  <CompetitorComparison />
                </>
              ) : (
                <div className="w-full h-64" aria-hidden="true" />
              )}

              <section id={!isBelowTheFoldVisible ? "live-demo" : undefined} aria-label="Live demo">
                {isBelowTheFoldVisible ? <SolutionDemo /> : <div className="w-full min-h-px" aria-hidden="true" />}
              </section>

              {isBelowTheFoldVisible ? <NextStepsStrip /> : null}

              <section id={!isBelowTheFoldVisible ? "roi-calculator" : undefined} aria-label="ROI calculator">
                {isBelowTheFoldVisible ? <CallValueCalculator /> : <div className="w-full min-h-px" aria-hidden="true" />}
              </section>

              {isBelowTheFoldVisible ? (
                <>
                <section className="section-spacer-compact bg-charcoal/5 border-y border-charcoal/10">
                  <div className="site-container max-w-3xl text-center">
                    <Reveal>
                      <p className="text-2xl sm:text-3xl font-bold mb-3" style={{ color: 'hsl(var(--charcoal))' }}>
                        Your competitor just answered the call you missed.
                      </p>
                      <p className="text-lg text-muted-foreground">
                        The average contractor misses 6 calls on a busy Saturday. At $800 per job, that's $4,800 walking out the door — every weekend.
                      </p>
                    </Reveal>
                  </div>
                </section>
                <section aria-labelledby="pricing-teaser-heading" className="section-spacer-compact bg-muted/30">
                  <div className="site-container max-w-4xl text-center">
                    <Reveal>
                      <PricingTeaserCard headingLevel="h2" />
                    </Reveal>
                  </div>
                </section>

                {/* Trade-specific landing pages */}
                <section aria-labelledby="trades-heading" className="section-spacer-compact bg-muted/30 border-t border-border/5">
                  <div className="site-container">
                    <Reveal className="text-center mb-6">
                      <h2 id="trades-heading" className="text-2xl sm:text-3xl font-bold mb-3">Built for your trade</h2>
                      <p className="text-muted-foreground max-w-xl mx-auto text-sm">
                        RingSnap understands the calls your trade gets — emergencies, price shoppers, after-hours — and handles them the right way.
                      </p>
                    </Reveal>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                      {[
                        { href: "/plumbers", icon: Wrench, title: "AI Receptionist for Plumbers", desc: "Burst pipes, sewer backups, after-hours emergencies — captured and dispatched every time." },
                        { href: "/hvac", icon: Thermometer, title: "AI Receptionist for HVAC", desc: "AC breakdowns, furnace emergencies, and maintenance calls handled 24/7 — including weekends." },
                        { href: "/electricians", icon: Zap, title: "AI Receptionist for Electricians", desc: "Safety triage, panel upgrades, power outages — every call answered and prioritized correctly." },
                        { href: "/roofing", icon: Home, title: "AI Receptionist for Roofers", desc: "Storm damage, leak calls, and new estimates — never miss a job when the weather turns." },
                        { href: "/handyman", icon: Hammer, title: "AI Receptionist for Handymen", desc: "Estimate requests, repair calls, and fix-it jobs booked while you're finishing the last one." },
                      ].map(({ href, icon: Icon, title, desc }, i) => (
                        <Reveal key={href} delayMs={i * 60}>
                          <Link
                            to={href}
                            className="group card-lift flex flex-col gap-3 p-5 rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-md transition-colors h-full"
                          >
                            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                              <Icon className="h-5 w-5 text-primary" />
                            </div>
                            <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors leading-snug">{title}</h3>
                            <p className="text-xs text-muted-foreground leading-relaxed flex-1">{desc}</p>
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                              See how it works <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                            </span>
                          </Link>
                        </Reveal>
                      ))}
                    </div>
                  </div>
                </section>

                {/* CRM Teaser */}
                <section className="section-spacer-compact bg-white border-t border-border/5">
                  <div className="site-container">
                    <Reveal className="flex flex-col md:flex-row items-center justify-between gap-8 p-8 md:p-12 rounded-2xl bg-gradient-to-br from-primary/5 to-off-white border border-primary/10 shadow-sm">
                      <div className="max-w-2xl text-center md:text-left">
                        <h2 className="text-2xl font-bold mb-3">Not just a receptionist — a built-in CRM</h2>
                        <p className="text-muted-foreground mb-0">
                          Every call creates a lead record automatically — job type, urgency, full transcript. Works with Jobber. No extra tools needed.
                        </p>
                      </div>
                      <Button
                        size="lg"
                        variant="outline"
                        className="rounded-full px-8 h-14 text-base font-semibold whitespace-nowrap border-2"
                        asChild
                      >
                        <Link to="/crm">See the Built-In CRM</Link>
                      </Button>
                    </Reveal>
                  </div>
                </section>

                {/* Top Field Guides */}
                <section aria-labelledby="field-guides-heading" className="section-spacer bg-white border-t border-border/5">
                  <div className="site-container">
                    <Reveal className="text-center mb-8">
                      <h2 id="field-guides-heading" className="text-2xl sm:text-3xl font-bold mb-3">Top Field Guides for Home Service Contractors</h2>
                      <p className="text-muted-foreground max-w-2xl mx-auto">
                        Free dispatcher scripts, emergency triage guides, and revenue calculators — built for HVAC, plumbing, and electrical businesses.
                      </p>
                    </Reveal>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                      {[
                        { href: "/resources/hvac-dispatcher-script-template", icon: Thermometer, label: "HVAC", title: "HVAC Dispatcher Script Template", desc: "Copy/paste scripts for standard calls, emergencies, price shoppers, and after-hours HVAC." },
                        { href: "/resources/plumbing-dispatcher-script-template", icon: Wrench, label: "Plumbing", title: "Plumbing Dispatcher Script Template", desc: "Burst pipe, sewer backup, drain cleaning scripts with emergency intake checklist." },
                        { href: "/resources/electrician-call-answering-script", icon: Zap, label: "Electrical", title: "Electrician Call Answering Script", desc: "Safety-first scripts for electrical emergencies, panel upgrades, and after-hours calls." },
                        { href: "/resources/missed-call-revenue-calculator", icon: Calculator, label: "Calculator", title: "Missed Call Revenue Calculator", desc: "See exactly how much revenue your shop loses from unanswered calls each month." },
                        { href: "/resources/hvac-emergency-call-triage", icon: FileText, label: "HVAC", title: "HVAC Emergency Call Triage", desc: "Triage guide for gas leaks, no-heat, and AC failures — what's urgent vs can wait." },
                        { href: "/resources/electrical-safety-triage-questions", icon: FileText, label: "Electrical", title: "Electrical Safety Triage Questions", desc: "The 8 dispatcher questions that assess danger and prioritize every electrical call." },
                      ].map(({ href, icon: Icon, label, title, desc }, i) => (
                        <Reveal key={href} delayMs={(i % 3) * 60}>
                          <Link
                            to={href}
                            className="group card-lift flex flex-col gap-3 p-5 rounded-2xl border border-border bg-card hover:border-primary/40 hover:shadow-md transition-colors h-full"
                          >
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                <Icon className="h-4 w-4 text-primary" />
                              </div>
                              <span className="text-xs font-medium text-muted-foreground">{label}</span>
                            </div>
                            <h3 className="font-semibold text-sm text-foreground group-hover:text-primary transition-colors leading-snug">{title}</h3>
                            <p className="text-xs text-muted-foreground leading-relaxed flex-1">{desc}</p>
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-primary">
                              Read guide <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                            </span>
                          </Link>
                        </Reveal>
                      ))}
                    </div>
                    <div className="text-center">
                      <Link to="/resources" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
                        Browse all 17 free guides and tools <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </section>

                {/* How We Compare */}
                <section aria-labelledby="compare-heading" className="section-spacer-compact bg-muted/30 border-t border-border/5">
                  <div className="site-container max-w-4xl text-center">
                    <h2 id="compare-heading" className="text-xl font-semibold mb-3">How RingSnap compares</h2>
                    <p className="text-muted-foreground mb-5 text-sm">See how we stack up against the alternatives contractors most often consider.</p>
                    <div className="flex flex-wrap justify-center gap-3 text-sm">
                      <Link to="/compare/ringsnap-vs-ruby" className="px-4 py-2 rounded-full border border-border bg-background hover:border-primary/40 hover:text-primary transition-colors">RingSnap vs Ruby</Link>
                      <Link to="/compare/ringsnap-vs-smith-ai" className="px-4 py-2 rounded-full border border-border bg-background hover:border-primary/40 hover:text-primary transition-colors">RingSnap vs Smith.ai</Link>
                      <Link to="/compare/ringsnap-vs-goodcall" className="px-4 py-2 rounded-full border border-border bg-background hover:border-primary/40 hover:text-primary transition-colors">RingSnap vs Goodcall</Link>
                      <Link to="/compare/ai-receptionist-vs-live-answering" className="px-4 py-2 rounded-full border border-border bg-background hover:border-primary/40 hover:text-primary transition-colors">AI vs Live Answering</Link>
                      <Link to="/compare/best-ai-receptionist-home-services" className="px-4 py-2 rounded-full border border-border bg-background hover:border-primary/40 hover:text-primary transition-colors">Best AI Receptionist Guide</Link>
                    </div>
                  </div>
                </section>

                <ContractorFooter />
                </>
              ) : null}
            </Suspense>
          </ErrorBoundary>
        </div>
        <MobileFooterCTA />
      </main>
    </>
  );
};

export default Index;
