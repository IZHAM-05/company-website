import Hero from "@/components/sections/Hero";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Services from "@/components/sections/Services";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import CallToAction from "@/components/sections/CallToAction";
import TechStack from "@/components/sections/TechStack";


export default function Home() {
  return (
    <>
  <Hero />
  <TechStack />
  <WhyChooseUs />
  <Services />
  <Process />
  <Testimonials />
  <CallToAction />
  </>
  )
}