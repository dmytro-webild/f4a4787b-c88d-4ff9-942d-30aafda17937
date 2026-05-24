"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import { Sparkles, Mic } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="small"
        sizing="largeSizeMediumTitles"
        background="floatingGradient"
        cardStyle="gradient-mesh"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="medium"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarLayoutFloatingOverlay
            navItems={[
              { name: "Features", id: "features" },
              { name: "Pricing", id: "pricing" },
              { name: "Contact", id: "contact" }
            ]}
            brandName="CartoonAI"
          />
        </div>

        <div id="hero" data-section="hero">
          <HeroOverlayTestimonial
            title="Bring Your Stories to Life with AI"
            description="Create professional cartoon videos with automated voice synthesis in minutes."
            testimonials={[
              { name: "Alex Rivet", handle: "@alex", testimonial: "Unmatched speed and quality.", rating: 5 }
            ]}
            buttons={[{ text: "Start Creating", href: "#contact" }]}
          />
        </div>

        <div id="about" data-section="about">
          <MetricSplitMediaAbout
            title="AI-Powered Animation"
            description="Our proprietary engine transforms your text into expressive, voiced-over characters."
            metrics={[
              { value: "50+", title: "Voice Profiles" },
              { value: "10k+", title: "Creators" }
            ]}
            mediaAnimation="slide-up"
            metricsAnimation="slide-up"
            useInvertedBackground={false}
          />
        </div>

        <div id="features" data-section="features">
          <FeatureCardTwentyFive
            title="Core Capabilities"
            description="Everything you need to produce cinematic quality animation."
            animationType="slide-up"
            useInvertedBackground={false}
            textboxLayout="split"
            features={[
              {
                title: "Smart Generation",                description: "AI-driven character design.",                icon: Sparkles,
                mediaItems: [{}, {}]
              },
              {
                title: "Voice Sync",                description: "Automated lip-sync for all voices.",                icon: Mic,
                mediaItems: [{}, {}]
              }
            ]}
          />
        </div>

        <div id="metrics" data-section="metrics">
          <MetricCardTwo
            title="Scale Your Output"
            description="Proven metrics for modern studios."
            metrics={[
              { id: "1", value: "100k+", description: "Videos Rendered" },
              { id: "2", value: "99%", description: "Satisfaction Rate" }
            ]}
            gridVariant="uniform-all-items-equal"
            animationType="slide-up"
            textboxLayout="default"
            useInvertedBackground={true}
          />
        </div>

        <div id="testimonials" data-section="testimonials">
          <TestimonialCardTwo
            title="Creator Feedback"
            description="Join thousands of happy users."
            animationType="slide-up"
            textboxLayout="split"
            useInvertedBackground={false}
            testimonials={[
              { id: "1", name: "Jordan P.", role: "Student", testimonial: "Saved me hundreds of hours." }
            ]}
          />
        </div>

        <div id="pricing" data-section="pricing">
          <PricingCardEight
            title="Flexible Plans"
            description="Tailored for individuals and agencies."
            animationType="slide-up"
            textboxLayout="split"
            useInvertedBackground={true}
            plans={[
              { id: "pro", badge: "Pro", price: "$79/mo", subtitle: "Unlimited access", buttons: [{ text: "Get Started" }], features: ["Voice Cloning", "4K Exports"] }
            ]}
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactSplit
            tag="Contact Us"
            title="Ready to Animate?"
            description="Get in touch for custom enterprise solutions."
            buttonText="Get Started"
            useInvertedBackground={false}
            background={{ variant: "plain" }}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterLogoEmphasis
            logoText="CartoonAI"
            columns={[
              { items: [{ label: "Features", href: "#features" }, { label: "Pricing", href: "#pricing" }] }
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
