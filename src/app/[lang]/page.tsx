import { About, ClientStrip, Cta, Faq, Farms, Hero, Programmes, Projects, ServicesSlider, Stats, Why } from "@/components/home";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <ClientStrip />
      <About />
      <ServicesSlider />
      <Why />
      <Projects />
      <Programmes />
      <Faq />
      <Farms />
      <Cta />
    </>
  );
}
