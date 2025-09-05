import { Cta } from "@/components/landing-page/cta";
import { Features } from "@/components/landing-page/features";
import { Footer } from "@/components/landing-page/footer";
import { Header } from "@/components/landing-page/header";
import { Hero } from "@/components/landing-page/hero";
import { HowItWorks } from "@/components/landing-page/how-it-works";
import { Pricing } from "@/components/landing-page/pricing";
import { Testimonials } from "@/components/landing-page/testimonials";

export default function Home() {
  return (
    <>
      <Header />

      <Hero />

      <Features />
      <HowItWorks />
      <Pricing />
      <Testimonials />
      <Cta />
      <Footer />
    </>
  );
}
