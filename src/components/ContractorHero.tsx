import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PhoneCall, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { capture } from "@/lib/analytics";
import { useCopyExperiment } from "@/hooks/useCopyExperiment";
import { setExperimentAttribution } from "@/lib/experimentAttribution";

type HeroCopyPayload = {
  headline: string;
  subheadline: string;
  cta: string;
};

const HOMEPAGE_HERO_EXPERIMENT_KEY = 'exp_homepage_hero_copy_v1';
const CONTROL_VARIANT = 'control';
const CONTROL_PAYLOAD: HeroCopyPayload = {
  headline: 'AI that Answers Like a Human',
  subheadline: 'Answers calls in under 2 rings. Try free for 3 days.',
  cta: 'Try free for 3 days',
};

export const ContractorHero = () => {
  const navigate = useNavigate();
  const [showPulseAnimation, setShowPulseAnimation] = useState(false);
  const experiment = useCopyExperiment<HeroCopyPayload>(
    HOMEPAGE_HERO_EXPERIMENT_KEY,
    CONTROL_PAYLOAD,
    { defaultVariant: CONTROL_VARIANT },
  );

  useEffect(() => {
    if (!experiment.isReady) return;

    capture(
      'hero_viewed',
      {
        experiment_key: HOMEPAGE_HERO_EXPERIMENT_KEY,
        variant: experiment.variant,
        page: 'homepage',
        section: 'hero',
      },
      { dedupKey: 'homepage_hero_viewed', dedupWindowMs: 60_000 },
    );
  }, [experiment.isReady, experiment.variant]);

  // Defer pulse animation start to avoid blocking LCP. Use requestIdleCallback if available,
  // otherwise setTimeout after 300ms to ensure animation doesn't fire during critical render.
  useEffect(() => {
    if ('requestIdleCallback' in window) {
      (requestIdleCallback as any)(() => setShowPulseAnimation(true), { timeout: 1000 });
    } else {
      const timer = setTimeout(() => setShowPulseAnimation(true), 300);
      return () => clearTimeout(timer);
    }
  }, []);

  // Going through the URL hash lets the homepage load the lazy demo section
  // first, then scroll once it is in place (see HashScrollHandler in App.tsx).
  const scrollToVapiDemo = () => {
    navigate({ hash: 'live-demo' });
  };

  const handleHeroCtaClick = () => {
    const ctaText = experiment.payload.cta;

    setExperimentAttribution({
      experimentKey: HOMEPAGE_HERO_EXPERIMENT_KEY,
      variant: experiment.variant,
      page: 'homepage',
      section: 'hero',
      ctaText,
    });

    capture('cta_clicked', {
      cta_location: 'hero',
      cta_text: ctaText,
      destination: '/start',
      experiment_key: HOMEPAGE_HERO_EXPERIMENT_KEY,
      variant: experiment.variant,
      page: 'homepage',
      section: 'hero',
    });

    navigate('/start');
  };

  return <section className="relative min-h-screen-safe flex items-center overflow-hidden section-spacer">
    {/* Background */}
    <div className="absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-gradient-to-br from-off-white to-cream/30" />
      <div className="absolute top-20 -right-40 w-96 h-96 gradient-core opacity-[0.07] blur-3xl rounded-full" />
    </div>

    <div className="site-container py-16 sm:py-20 lg:py-28">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* Left Column */}
        <div>


          <div className="space-y-8">
            <h1 className="text-h1">
              {experiment.payload.headline}
            </h1>

            <div className="space-y-4">
              <h2 className="text-h3 text-charcoal/90">
                {experiment.payload.subheadline}
              </h2>
            </div>

            {/* Primary + secondary CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg h-14 px-8 font-semibold rounded-full bg-primary text-white hover:bg-terracotta-dark active:scale-[0.98] transition-colors duration-200" onClick={handleHeroCtaClick}>
                <PhoneCall className="mr-2" />
                {experiment.payload.cta}
              </Button>
              <Button size="lg" variant="ghost" className="text-lg h-14 px-8 font-semibold rounded-full text-charcoal hover:bg-charcoal/5 active:scale-[0.98] transition-colors duration-200" onClick={scrollToVapiDemo}>
                Hear it Live
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-charcoal/5">
              <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-cream/50 text-sm text-charcoal">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span className="font-medium">No contracts</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-cream/50 text-sm text-charcoal">
                <CheckCircle className="w-4 h-4 text-primary" />
                <span className="font-medium">Free trial</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-full bg-cream/50 text-sm text-charcoal">
                <PhoneCall className="w-4 h-4 text-primary" />
                <span className="font-medium">All call types covered</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Transcript */}
        <div className="relative">
          <div className="relative p-1 rounded-2xl bg-gradient-to-br from-terracotta/20 to-cream/20">
            <div className="relative p-6 sm:p-8 rounded-2xl bg-white/90 backdrop-blur-xl">
              <Badge variant="gradient" className="absolute -top-3 -right-3 px-4 py-1.5 text-xs font-bold rounded-full shadow-xl">
                &lt;1s pickup
              </Badge>

              <div className="text-xs text-foreground/40 uppercase tracking-wider mb-4">
                Live call transcript
              </div>

              <div className="space-y-3 text-sm leading-relaxed">
                <div className="hero-line" style={{ animationDelay: '150ms' }}>
                  <span className="font-semibold text-gradient-core">RingSnap:</span>
                  <span className="text-foreground/80"> Thanks for calling Summit Plumbing. How can I help?</span>
                </div>
                <div className="hero-line" style={{ animationDelay: '550ms' }}>
                  <span className="font-semibold text-foreground">Caller:</span>
                  <span className="text-foreground/80"> I have a burst pipe in the basement, water everywhere!</span>
                </div>
                <div className="hero-line" style={{ animationDelay: '950ms' }}>
                  <span className="font-semibold text-gradient-core">RingSnap:</span>
                  <span className="text-foreground/80"> That's an emergency. Turn your main shutoff valve clockwise. I'm routing our on-call tech now. What's your address?</span>
                </div>
                <div className="hero-line" style={{ animationDelay: '1400ms' }}>
                  <span className="font-semibold text-gradient-core">RingSnap:</span>
                  <span className="text-foreground/80"> Got it. You're scheduled for arrival in 45 minutes. Text confirmation sent.</span>
                </div>

                <div className="hero-line flex items-center gap-2 pt-4 border-t border-foreground/5" style={{ animationDelay: '1750ms' }}>
                  <div className="flex items-center gap-1">
                    <div className={`w-1 h-4 gradient-core rounded ${showPulseAnimation ? 'animate-pulse' : ''}`} />
                    <div className={`w-1 h-6 gradient-core rounded ${showPulseAnimation ? 'animate-pulse' : ''}`} style={{
                      animationDelay: showPulseAnimation ? '75ms' : undefined
                    }} />
                    <div className={`w-1 h-4 gradient-core rounded ${showPulseAnimation ? 'animate-pulse' : ''}`} style={{
                      animationDelay: showPulseAnimation ? '150ms' : undefined
                    }} />
                    <div className={`w-1 h-5 gradient-core rounded ${showPulseAnimation ? 'animate-pulse' : ''}`} />
                  </div>
                  <span className="text-xs text-foreground/40">Call active • 0:47</span>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-6 py-3 bg-white rounded-full shadow-2xl border border-charcoal/20">
            <div className="text-center">
              <span className="text-lg font-bold text-gradient-core">Full call logs</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>;
};
