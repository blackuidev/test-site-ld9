import { AuroraBackground } from "@/components/lightswind/aurora-background";
import { GlowingCards, GlowingCardsItem } from "@/components/lightswind/glowing-cards";
import { SlidingLogoMarquee } from "@/components/lightswind/sliding-logo-marquee";
import { Button } from "@/components/lightswind/button";
import { services, pricingTiers, trustedLogos } from "@/lib/constants";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/lightswind/card";

const Index = () => {
  return (
    <div className="bg-black text-white">
      {/* Hero Section */}
      <AuroraBackground>
        <motion.div
          initial={{ opacity: 0.0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: "easeInOut",
          }}
          className="relative flex flex-col gap-4 items-center justify-center px-4 min-h-screen"
        >
          <div className="text-3xl md:text-7xl font-bold dark:text-white text-center">
            Building Digital Masterpieces
          </div>
          <div className="font-extralight text-base md:text-4xl dark:text-neutral-200 py-4 text-center">
            Your Vision, Our Code. We build fast, secure, and beautiful websites.
          </div>
          <Button className="bg-purple-600 hover:bg-purple-700 text-white dark:text-white rounded-full w-fit px-8 py-4 text-lg">
            Start Your Project
          </Button>
        </motion.div>
      </AuroraBackground>

      {/* Trusted By Section */}
      <section className="py-20 bg-black">
        <div className="container mx-auto px-6">
          <h2 className="text-center text-2xl font-semibold text-gray-400 mb-8">
            Trusted by the world's most innovative companies
          </h2>
          <SlidingLogoMarquee logos={trustedLogos} />
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">Our Services</h2>
          <p className="text-lg text-gray-400 text-center mb-12">
            We offer a wide range of services to help you succeed online.
          </p>
          <GlowingCards>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map((service, index) => (
                  <GlowingCardsItem key={index} className="w-full">
                    <div className="p-6 bg-gray-900/80 rounded-lg h-full">
                      <service.icon className="w-10 h-10 mb-4 text-purple-400" />
                      <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                      <p className="text-gray-400">{service.description}</p>
                    </div>
                  </GlowingCardsItem>
                ))}
              </div>
          </GlowingCards>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-900/50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">Flexible Pricing</h2>
          <p className="text-lg text-gray-400 text-center mb-12">
            Choose a plan that works for your business. No hidden fees.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingTiers.map((tier) => (
              <Card key={tier.name} className={`flex flex-col bg-gray-900/80 text-white border ${tier.popular ? 'border-purple-500 border-2 relative' : 'border-gray-700'}`}>
                {tier.popular && (
                  <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
                    <div className="bg-purple-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                      POPULAR
                    </div>
                  </div>
                )}
                <CardHeader className="pt-8">
                  <CardTitle className="text-2xl font-bold">{tier.name}</CardTitle>
                  <CardDescription className="text-gray-400">{tier.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="mb-6">
                    <span className="text-5xl font-extrabold">{tier.price}</span>
                    <span className="text-gray-400">{tier.period}</span>
                  </div>
                  <ul className="space-y-4">
                    {tier.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className={`w-full ${tier.popular ? 'bg-purple-600 hover:bg-purple-700' : 'bg-gray-700 hover:bg-gray-600'} text-white`}>
                    {tier.cta}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
            Let's build something amazing together. Contact us today for a free consultation and quote.
          </p>
          <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-10 py-5 text-xl">
            Let's Talk
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
