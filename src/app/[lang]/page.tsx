import { ClientStrip, Cta, Faq, Farms, Hero, Programmes, Projects, ServicesSlider, Stats, Team, Why } from "@/components/home";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <ClientStrip />
      <Team />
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
