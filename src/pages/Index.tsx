import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import AlwaysAnswered from "@/components/AlwaysAnswered";
import Customizable from "@/components/Customizable";
import Scheduling from "@/components/Scheduling";
import Dashboard from "@/components/Dashboard";
import MissedCallCost from "@/components/MissedCallCost";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import CTA from "@/components/CTA";
import YearRoundSupport from "@/components/YearRoundSupport";

const Index = () => {
  return <div className="min-h-screen">
      <Navbar />
      <Hero />
      <AlwaysAnswered />
      <Customizable />
      <Scheduling />
      <Dashboard />
      <YearRoundSupport />
      <MissedCallCost />
      <CTA />
      <Footer />
    </div>;
};
export default Index;