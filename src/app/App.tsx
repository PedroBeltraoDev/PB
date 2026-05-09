import { Hero } from "./components/Hero";
import { Benefits } from "./components/Benefits";
import { BeforeAfter } from "./components/BeforeAfter";
import { Templates } from "./components/Templates";
import { Process } from "./components/Process";
import { Testimonials } from "./components/Testimonials";
import { FAQ } from "./components/FAQ";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground dark">
      <Hero />
      <Benefits />
      <BeforeAfter />
      <Templates />
      <Process />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}