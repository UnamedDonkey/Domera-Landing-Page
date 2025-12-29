import { Settings, Zap, MessageCircle } from "lucide-react";

const YearRoundSupport = () => {
  const features = [
    {
      icon: Settings,
      title: "Ongoing Adjustments",
      description: "Scripts, workflows, and call handling are refined as your business needs change."
    },
    {
      icon: Zap,
      title: "Fast Issue Resolution",
      description: "If anything breaks or needs tuning, we fix it quickly so your calls stay on track."
    },
    {
      icon: MessageCircle,
      title: "Questions and Improvements",
      description: "Reach out anytime for support, feedback, or to request performance improvements."
    }
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-background via-primary/5 to-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Year Round{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Support and Continuous Optimization
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your AI caller is actively maintained. We handle updates, fixes, and improvements so performance stays high as your business evolves.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="text-center p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-colors"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default YearRoundSupport;
