import { Phone, Calendar, Settings, Clock, TrendingUp, Shield } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: Phone,
    title: "24/7 Call Answering",
    description: "Never miss a lead. Our AI picks up every call instantly, day or night, ensuring you capture every opportunity.",
  },
  {
    icon: Calendar,
    title: "Smart Scheduling",
    description: "Automatically books appointments into your calendar with intelligent conflict detection and customer preferences.",
  },
  {
    icon: Settings,
    title: "Fully Customizable",
    description: "Tailor the AI to your business needs. Custom greetings, questions, and workflows that match your brand.",
  },
  {
    icon: Clock,
    title: "Instant Response",
    description: "Customers get immediate answers. No hold times, no voicemail. Just instant, professional service.",
  },
  {
    icon: TrendingUp,
    title: "Boost Conversions",
    description: "Convert more leads into appointments with consistent, professional interactions that never have an off day.",
  },
  {
    icon: Shield,
    title: "Secure & Reliable",
    description: "Enterprise-grade security with 99.9% uptime. Your customer data is protected and your business stays running.",
  },
];

const Features = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Everything You Need to{" "}
            <span className="bg-gradient-to-r from-primary to-[hsl(190_85%_50%)] bg-clip-text text-transparent">
              Scale Your Business
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Powerful features designed specifically for home improvement businesses
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-6 hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/50 bg-card/50 backdrop-blur-sm"
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-[hsl(190_85%_50%)] flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
