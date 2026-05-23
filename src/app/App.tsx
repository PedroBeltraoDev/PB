import { lazy, Suspense } from "react";
import { Hero } from "./components/Hero";

const Benefits = lazy(() => import("./components/Benefits").then((module) => ({ default: module.Benefits })));
const BeforeAfter = lazy(() => import("./components/BeforeAfter").then((module) => ({ default: module.BeforeAfter })));
const Templates = lazy(() => import("./components/Templates").then((module) => ({ default: module.Templates })));
const Process = lazy(() => import("./components/Process").then((module) => ({ default: module.Process })));
const Testimonials = lazy(() => import("./components/Testimonials").then((module) => ({ default: module.Testimonials })));
const FAQ = lazy(() => import("./components/FAQ").then((module) => ({ default: module.FAQ })));
const CTA = lazy(() => import("./components/CTA").then((module) => ({ default: module.CTA })));
const Footer = lazy(() => import("./components/Footer").then((module) => ({ default: module.Footer })));

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground dark">
      <Hero />
      <Suspense fallback={null}>
        <Benefits />
        <BeforeAfter />
        <Templates />
        <Process />
        <Testimonials />
        <FAQ />
        <CTA />
        <Footer />
      </Suspense>
    </div>
  );
}
