"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextAbout from '@/components/sections/about/TextAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="medium"
        background="floatingGradient"
        cardStyle="gradient-bordered"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Portfolio",
          id: "#portfolio",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
      ]}
      brandName="GlassDev"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "sparkles-gradient",
      }}
      logoText="Building Your Digital Vision"
      description="We specialize in crafting high-performance, glass-inspired, modern websites for businesses that want to stand out. Let's create your digital future."
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
        {
          text: "View Portfolio",
          href: "#portfolio",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/remote-worker-personal-apartment-office-using-mockup-tablet_482257-124323.jpg"
      mediaAnimation="slide-up"
      imageAlt="glassmorphism tech background"
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Crafted with Precision, Designed for Elegance"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Web Design",
          description: "Custom UI/UX with modern glass effects.",
          imageSrc: "http://img.b2bpic.net/free-vector/gradient-electronics-logos-pack_23-2148971491.jpg",
          imageAlt: "web design icon",
        },
        {
          title: "Cloud Solutions",
          description: "Scalable hosting and cloud infrastructure.",
          imageSrc: "http://img.b2bpic.net/free-photo/settings-icon-front-side-white-background_187299-40209.jpg",
          imageAlt: "cloud computing icon",
        },
        {
          title: "Speed Optimization",
          description: "Lightning-fast load times guaranteed.",
          imageSrc: "http://img.b2bpic.net/free-vector/meditation-app-screens-collection_23-2148628455.jpg",
          imageAlt: "speed icon",
        },
      ]}
      title="Our Expert Services"
      description="Comprehensive development solutions for your business needs."
    />
  </div>

  <div id="portfolio" data-section="portfolio">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "UI/UX",
          name: "Modern Dashboard",
          price: "Custom",
          rating: 5,
          reviewCount: "12",
          imageSrc: "http://img.b2bpic.net/free-vector/flat-design-abstract-geometric-real-estate-landing-page_23-2149180402.jpg",
          imageAlt: "dashboard ui design",
        },
        {
          id: "p2",
          brand: "App",
          name: "Mobile Interface",
          price: "Custom",
          rating: 5,
          reviewCount: "8",
          imageSrc: "http://img.b2bpic.net/free-photo/light-bulb-right-side-with-white-background_187299-39888.jpg",
          imageAlt: "app interface ui",
        },
        {
          id: "p3",
          brand: "Store",
          name: "E-Commerce",
          price: "Custom",
          rating: 5,
          reviewCount: "22",
          imageSrc: "http://img.b2bpic.net/free-photo/monochromatic-urban-minimal-landscape_23-2151012338.jpg",
          imageAlt: "ecommerce ui design",
        },
        {
          id: "p4",
          brand: "Finance",
          name: "Data Portal",
          price: "Custom",
          rating: 5,
          reviewCount: "5",
          imageSrc: "http://img.b2bpic.net/free-photo/financial-software-ui-pc-screen-apartment-office-desk_482257-122945.jpg",
          imageAlt: "finance dashboard ui",
        },
        {
          id: "p5",
          brand: "Social",
          name: "Platform UI",
          price: "Custom",
          rating: 5,
          reviewCount: "15",
          imageSrc: "http://img.b2bpic.net/free-photo/smart-car-navigator-interface-windshield-hologram_53876-103040.jpg",
          imageAlt: "social network ui",
        },
        {
          id: "p6",
          brand: "Corp",
          name: "Business Landing",
          price: "Custom",
          rating: 5,
          reviewCount: "10",
          imageSrc: "http://img.b2bpic.net/free-vector/business-landing-page-with-photo_23-2148312961.jpg",
          imageAlt: "corporate website layout",
        },
      ]}
      title="Our Work"
      description="Pick your favorite style and let us adapt it for you."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          tag: "Starter",
          price: "$1,999",
          period: "one-time",
          description: "Perfect for small sites.",
          button: {
            text: "Get Started",
          },
          featuresTitle: "Includes:",
          features: [
            "Responsive Design",
            "Basic SEO",
            "Fast Support",
          ],
        },
        {
          id: "pro",
          tag: "Popular",
          price: "$4,999",
          period: "one-time",
          description: "Best for growing businesses.",
          button: {
            text: "Choose Pro",
          },
          featuresTitle: "Includes:",
          features: [
            "Advanced Glass Effects",
            "Full SEO Package",
            "Monthly Maintenance",
          ],
        },
        {
          id: "enterprise",
          tag: "Elite",
          price: "$9,999",
          period: "one-time",
          description: "Custom complex web apps.",
          button: {
            text: "Talk to Us",
          },
          featuresTitle: "Includes:",
          features: [
            "Custom Backend",
            "Design System",
            "Priority 24/7 Support",
          ],
        },
      ]}
      title="Flexible Packages"
      description="Choose the best plan for your scale and needs."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Agency Milestones"
      tag="Trusted Quality"
      metrics={[
        {
          id: "m1",
          value: "150+",
          description: "Projects Delivered",
        },
        {
          id: "m2",
          value: "99.9%",
          description: "Uptime Rate",
        },
        {
          id: "m3",
          value: "4.9/5",
          description: "Client Rating",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah",
          role: "CEO",
          company: "Tech",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/elegant-man-dancing_1154-100.jpg",
          imageAlt: "professional portrait",
        },
        {
          id: "2",
          name: "Mike",
          role: "CTO",
          company: "Labs",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-smiley-woman-portrait_23-2149005398.jpg",
          imageAlt: "professional headshot",
        },
        {
          id: "3",
          name: "Emma",
          role: "CMO",
          company: "Growth",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/corporate-business-people_23-2148827022.jpg",
          imageAlt: "professional portrait",
        },
        {
          id: "4",
          name: "David",
          role: "Founder",
          company: "StartUp",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/man-colleagues-talking-selfie-picture-after-successful-briefing-meeting_482257-123570.jpg",
          imageAlt: "professional portrait",
        },
        {
          id: "5",
          name: "Alice",
          role: "Lead",
          company: "Design",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/hey-check-this-out-happy-businessman-suit-pointing-fingers-down-smiling-inviting-event-sho_1258-162869.jpg",
          imageAlt: "happy businesswoman",
        },
      ]}
      kpiItems={[
        {
          value: "20%",
          label: "Faster Load",
        },
        {
          value: "50%",
          label: "Higher Conversion",
        },
        {
          value: "100%",
          label: "Unique Style",
        },
      ]}
      title="Loved by Our Clients"
      description="See what others say about our glass-inspired web design services."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Let's Connect"
      title="Ready to build your glass-inspired website?"
      description="Contact us today for a free design audit."
      imageSrc="http://img.b2bpic.net/free-photo/stone-texture-background_1194-8331.jpg"
      mediaAnimation="slide-up"
      imageAlt="abstract glass background"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="GlassDev"
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Services",
              href: "#services",
            },
          ],
        },
        {
          title: "Work",
          items: [
            {
              label: "Portfolio",
              href: "#portfolio",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
