import { Phone, MessageSquare, Calendar } from "lucide-react";

const steps = [
  {
    icon: Phone,
    title: "Customer Calls",
    description: "A potential customer calls your business. Our AI answers immediately, professionally representing your brand.",
    number: "01",
  },
  {
    icon: MessageSquare,
    title: "AI Qualifies Lead",
    description: "The AI asks custom questions to understand their needs, budget, and timeline using your specific criteria.",
    number: "02",
  },
  {
    icon: Calendar,
    title: "Appointment Booked",
    description: "The system schedules an appointment, sends confirmations, and adds it to your calendar automatically.",
    number: "03",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container px-4 mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How It{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Works
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Simple, automated, and effective. Set up in minutes, run forever.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Connection line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-accent to-primary -translate-y-1/2" />
            
            <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 relative">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="relative">
                    <div className="text-center space-y-4">
                      {/* Number badge */}
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted text-2xl font-bold text-muted-foreground mb-2">
                        {step.number}
                      </div>
                      
                      {/* Icon */}
                      <div className="flex justify-center">
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-[hsl(190_85%_50%)] flex items-center justify-center shadow-lg">
                          <Icon className="w-10 h-10 text-primary-foreground" />
                        </div>
                      </div>

                      {/* Content */}
                      <h3 className="text-2xl font-bold">{step.title}</h3>
                      <p className="text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
