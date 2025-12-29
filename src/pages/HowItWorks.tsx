import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Phone, MessageSquare, Calendar, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const steps = [
  {
    icon: Phone,
    title: "Customer Calls",
    description: "A potential customer calls your business. Our AI answers immediately, professionally representing your brand.",
    number: "01",
    details: [
      "Instant pickup - no rings, no waiting",
      "Professional greeting customized to your brand",
      "Natural conversation flow",
    ],
  },
  {
    icon: MessageSquare,
    title: "AI Qualifies Lead",
    description: "The AI asks custom questions to understand their needs, budget, and timeline using your specific criteria.",
    number: "02",
    details: [
      "Custom qualification questions",
      "Intelligent follow-up based on responses",
      "Captures all relevant information",
    ],
  },
  {
    icon: Calendar,
    title: "Appointment Booked",
    description: "The system schedules an appointment, sends confirmations, and adds it to your calendar automatically.",
    number: "03",
    details: [
      "Real-time calendar sync",
      "Automatic conflict detection",
      "SMS and email confirmations",
    ],
  },
];

const HowItWorksPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            How It{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Works
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our AI receptionist handles your calls 24/7, qualifies leads, and books appointments automatically. Here's exactly how the process works.
          </p>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="space-y-16">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isEven = index % 2 === 1;
              
              return (
                <div 
                  key={index} 
                  className={`flex flex-col ${isEven ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-16 items-center`}
                >
                  {/* Icon and Number */}
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-xl">
                        <Icon className="w-16 h-16 text-primary-foreground" />
                      </div>
                      <div className="absolute -top-4 -right-4 w-12 h-12 rounded-full bg-muted flex items-center justify-center text-xl font-bold text-muted-foreground border-4 border-background">
                        {step.number}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`flex-1 ${isEven ? 'lg:text-right' : 'lg:text-left'} text-center`}>
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">{step.title}</h2>
                    <p className="text-lg text-muted-foreground mb-6">{step.description}</p>
                    <ul className={`space-y-3 ${isEven ? 'lg:ml-auto' : ''} max-w-md ${isEven ? 'lg:text-right' : ''} mx-auto lg:mx-0`}>
                      {step.details.map((detail, detailIndex) => (
                        <li 
                          key={detailIndex} 
                          className={`flex items-center gap-3 ${isEven ? 'lg:flex-row-reverse' : ''}`}
                        >
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                          <span className="text-foreground/80">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 bg-muted/30">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Set up your AI receptionist in minutes and never miss a lead again.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gap-2" asChild>
              <Link to="/try-it-out" onClick={() => window.scrollTo(0, 0)}>Try It Out <ArrowRight className="w-4 h-4" /></Link>
            </Button>
            <Button size="lg" variant="ghost" className="border border-border/50 hover:bg-muted/50 hover:border-border hover:text-foreground" asChild>
              <Link to="/pricing" onClick={() => window.scrollTo(0, 0)}>View Pricing</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HowItWorksPage;
