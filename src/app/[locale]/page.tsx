import Hero from "@/components/Hero";
import ShutterStack from "@/components/ShutterStack";
import ServicesShowcase from "@/components/ServicesShowcase";
import MeetAimt from "@/components/MeetAimt";
import Products from "@/components/Products";
import ProductOverviewLayers from "@/components/ProductOverviewLayers";
import Industries from "@/components/Industries";
import Testimonials3D from "@/components/Testimonials3D";
import OurClients from "@/components/OurClients";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative">
      <Hero />
      <ServicesShowcase />
      <ShutterStack
        from={<MeetAimt />}
        to={<Products />}
        fromBg="#ffffff"
        bandColor="#eef2f7"
      />
      <ProductOverviewLayers />
      <Testimonials3D />
      <OurClients />
      <Industries />
      <Faq />
      <Contact />
    </main>
  );
}
