"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitDoubleCarousel from '@/components/sections/hero/HeroSplitDoubleCarousel';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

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
      <NavbarStyleCentered
      navItems={[
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="CartoonAI"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDoubleCarousel
      background={{
        variant: "gradient-bars",
      }}
      title="Bring Your Stories to Life with AI Cartoon Studio"
      description="Create high-quality cartoon videos with seamless voice synthesis in minutes. Professional-grade character animation made simple."
      leftCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/working-from-home-ergonomic-workstation_23-2149204655.jpg",
          imageAlt: "AI Animation Suite",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-abstract-technology-background-network-communications_1048-15476.jpg",
          imageAlt: "Voice Sync Tool",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/cyber-security-expert-working-with-technology-neon-lights_23-2151645587.jpg",
          imageAlt: "Character Customizer",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/modern-home-office-stylish-apartment-with-wooden-furniture_482257-119920.jpg",
          imageAlt: "Animation Engine",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-man-developing-photos_23-2149893842.jpg",
          imageAlt: "Renderer",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/computer-desk-with-ui-gpt-application-turning-text-prompt-into-photos_482257-118726.jpg",
          imageAlt: "Final Export",
        },
      ]}
      rightCarouselItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/technology-specialist-filming-technology-review-v-mount-battery_482257-124194.jpg",
          imageAlt: "Studio",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/person-using-ar-technology-perform-their-occupation_23-2151137492.jpg",
          imageAlt: "Studio",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/software-developer-home-office-coding-desktop-using-ai-powered-script_482257-121012.jpg",
          imageAlt: "Studio",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-optical-fiber-detail_23-2149182535.jpg",
          imageAlt: "Studio",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/digital-training-innovation-concept-with-futuristic-interface-screens_1134-352.jpg",
          imageAlt: "Studio",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/african-streamer-regrets-losing-live-space-shooter-game-tournament-touching-temple-chatting-with-team-professional-gamer-streaming-online-video-games-with-new-graphics-powerful-computer_482257-12659.jpg",
          imageAlt: "Studio",
        },
      ]}
      buttons={[
        {
          text: "Start Creating",
          href: "#contact",
        },
      ]}
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/close-up-beautiful-optical-fiber-details_23-2149212620.jpg",
          alt: "User avatar",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-ferromagnetic-metal_23-2148253584.jpg",
          alt: "User avatar",
        },
        {
          src: "http://img.b2bpic.net/free-photo/mechanism-beautiful-japanese-umbrella-closeup_185193-162926.jpg",
          alt: "User avatar",
        },
        {
          src: "http://img.b2bpic.net/free-photo/people-developing-photos-darkroom-side-view_23-2149893993.jpg",
          alt: "User avatar",
        },
        {
          src: "http://img.b2bpic.net/free-photo/3d-data-technology-background-with-low-poly-plexus-design_1048-18066.jpg",
          alt: "User avatar",
        },
      ]}
      avatarText="Join 10,000+ creators"
      marqueeItems={[
        {
          type: "text",
          text: "Ultra-Fast Rendering",
        },
        {
          type: "text",
          text: "Commercial Rights Included",
        },
        {
          type: "text",
          text: "50+ Voices",
        },
        {
          type: "text",
          text: "Easy Lip Sync",
        },
        {
          type: "text",
          text: "Cloud Studio",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={true}
      title="Revolutionizing Digital Storytelling"
      description={[
        "Our proprietary AI engine bridges the gap between creative vision and visual output. No complex software experience required.",
        "Transform text into expressive, voiced-over cartoon characters with automated lip-syncing and dynamic storytelling capabilities.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: "f1",
          title: "Smart Character Creation",
          descriptions: [
            "Customize character archetypes with a simple text prompt.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/robot-90s_23-2151901254.jpg",
        },
        {
          id: "f2",
          title: "Voice Synthesis Engine",
          descriptions: [
            "Choose from over 50+ emotional, high-fidelity voice profiles.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-dark-background-with-green-lines-generative-ai_169016-30616.jpg",
        },
        {
          id: "f3",
          title: "Automated Motion Capture",
          descriptions: [
            "AI-driven lip syncing ensures character expressions match your audio.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/illustrated-rendering-twin-avatar_23-2151061386.jpg",
        },
      ]}
      title="Unrivaled Animation Capabilities"
      description="Powerful tools designed for creators, marketers, and developers."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="Proven Performance"
      tag="Milestones"
      metrics={[
        {
          id: "m1",
          value: "100k+",
          description: "Videos Created",
        },
        {
          id: "m2",
          value: "24/7",
          description: "High-Speed Render",
        },
        {
          id: "m3",
          value: "99.9%",
          description: "Customer Satisfaction",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Alex Rivet",
          date: "Jan 2024",
          title: "Creative Director",
          quote: "The speed at which I can produce high-quality animation is incredible.",
          tag: "Pro",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-adult-businesswoman-smiling_23-2148452640.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-unknown-woman-posing_23-2149417557.jpg",
        },
        {
          id: "t2",
          name: "Maria Lopez",
          date: "Feb 2024",
          title: "Indie Filmmaker",
          quote: "My characters finally have the voice and personality I envisioned.",
          tag: "User",
          avatarSrc: "http://img.b2bpic.net/free-photo/successful-businesswoman-holding-papers_23-2148452649.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-tattoo-artist-indoors-side-view_23-2149445974.jpg",
        },
        {
          id: "t3",
          name: "Sam Thorne",
          date: "Mar 2024",
          title: "Content Creator",
          quote: "User friendly, fast, and the voice synthesis is truly scary good.",
          tag: "Pro",
          avatarSrc: "http://img.b2bpic.net/free-photo/side-view-woman-developing-photos_23-2149893933.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/process-creating-stand-up-comedy_23-2151058821.jpg",
        },
        {
          id: "t4",
          name: "Jordan P.",
          date: "Apr 2024",
          title: "Animation Student",
          quote: "Saved me hundreds of hours on manual keyframing projects.",
          tag: "User",
          avatarSrc: "http://img.b2bpic.net/free-photo/corporate-young-woman-with-eyeglasses-holding-papers_23-2148452647.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/colorful-light-prisms-effect_23-2148898156.jpg",
        },
        {
          id: "t5",
          name: "Sarah H.",
          date: "May 2024",
          title: "Marketing Manager",
          quote: "Our video conversion rates have doubled since we started.",
          tag: "Pro",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-happy-man-with-wine-glass-night-club_23-2148037554.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/dreamy-african-man-glasses-standing-street-outdoor-photo-stylish-black-guy-listening-music-headphones_197531-21803.jpg",
        },
      ]}
      title="What Creators Say"
      description="Join thousands of creators producing world-class content."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "basic",
          badge: "Entry",
          price: "$29/mo",
          subtitle: "Basic Studio Access",
          features: [
            "10 Videos/mo",
            "Standard Voice",
            "720p Output",
          ],
          buttons: [
            {
              text: "Get Started",
              href: "#",
            },
          ],
        },
        {
          id: "pro",
          badge: "Pro",
          price: "$79/mo",
          subtitle: "Pro Production Suite",
          features: [
            "Unlimited Videos",
            "Premium Voices",
            "4K Resolution",
            "Commercial Rights",
          ],
          buttons: [
            {
              text: "Choose Pro",
              href: "#",
            },
          ],
        },
        {
          id: "ent",
          badge: "Enterprise",
          price: "$199/mo",
          subtitle: "Agency Enterprise",
          features: [
            "Custom Character Lab",
            "Voice Cloning",
            "Team Collaboration",
            "Priority Queue",
          ],
          buttons: [
            {
              text: "Contact Sales",
              href: "#",
            },
          ],
        },
      ]}
      title="Choose Your Studio Plan"
      description="Flexible plans designed to grow with your production needs."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Launch Your Studio"
      description="Get in touch to learn more about our enterprise solutions or request a personalized demo."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Full Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email Address",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Tell us about your project...",
      }}
      imageSrc="http://img.b2bpic.net/free-photo/close-up-technician-uses-laptop-sustainable-data-center-implementing-green-technologies_482257-136140.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Platform",
          items: [
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
            {
              label: "Community",
              href: "#",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#",
            },
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Privacy",
              href: "#",
            },
          ],
        },
      ]}
      logoText="CartoonAI"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
