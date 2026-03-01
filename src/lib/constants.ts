import { Zap, Code, Palette, Search, Shield, Rocket } from "lucide-react";

export const navLinks = [
  { name: "Home", href: "#" },
  { name: "Services", href: "#services" },
  { name: "Pricing", href: "#pricing" },
  { name: "Contact", href: "#contact" },
];

export const services = [
  {
    icon: Code,
    title: "Web Development",
    description: "Building high-performance, scalable web applications with modern technologies.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Creating intuitive and beautiful user interfaces that provide an exceptional user experience.",
  },
  {
    icon: Search,
    title: "SEO Optimization",
    description: "Improving your site's visibility on search engines to attract more organic traffic.",
  },
  {
    icon: Shield,
    title: "Security & Maintenance",
    description: "Ensuring your web application is secure, up-to-date, and running smoothly.",
  },
    {
    icon: Rocket,
    title: "Performance Tuning",
    description: "Optimizing your website for speed and a seamless user experience.",
  },
    {
    icon: Zap,
    title: "API Integration",
    description: "Connecting your web application with third-party services and APIs.",
  },
];

export const pricingTiers = [
  {
    name: "Starter",
    price: "$499",
    period: "/project",
    description: "Perfect for individuals and small businesses getting started.",
    features: [
      "Responsive Landing Page",
      "Basic SEO Setup",
      "Contact Form",
      "1 Week Support",
    ],
    cta: "Get Started",
    popular: false,
  },
  {
    name: "Business",
    price: "$1,499",
    period: "/project",
    description: "Ideal for growing businesses that need more features and support.",
    features: [
      "5-Page Website",
      "Advanced SEO",
      "CMS Integration",
      "1 Month Support",
      "Analytics Setup",
    ],
    cta: "Choose Business",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations with custom needs and dedicated support.",
    features: [
      "Unlimited Pages",
      "E-commerce Functionality",
      "Custom API Integrations",
      "Dedicated Support",
      "Performance Optimization",
    ],
    cta: "Contact Us",
    popular: false,
  },
];

export const trustedLogos = [
    { src: "https://tailwindui.com/img/logos/158x48/transistor-logo-white.svg", alt: "Transistor" },
    { src: "https://tailwindui.com/img/logos/158x48/reform-logo-white.svg", alt: "Reform" },
    { src: "https://tailwindui.com/img/logos/158x48/tuple-logo-white.svg", alt: "Tuple" },
    { src: "https://tailwindui.com/img/logos/158x48/savvycal-logo-white.svg", alt: "SavvyCal" },
    { src: "https://tailwindui.com/img/logos/158x48/statamic-logo-white.svg", alt: "Statamic" },
];
