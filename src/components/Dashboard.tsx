import { Calendar, Phone, BarChart3, CheckCircle2 } from "lucide-react";
import dashboardScreenshot from "@/assets/dashboard-screenshot.svg";
const Dashboard = () => {
  const features = [{
    icon: BarChart3,
    title: "Call Statistics",
    description: "Track call volume, conversion rates, and performance metrics at a glance"
  }, {
    icon: Phone,
    title: "Call Records",
    description: "Access detailed logs of every call with outcomes, transcripts, and notes"
  }, {
    icon: Calendar,
    title: "Calendar Sync",
    description: "Seamlessly integrates with Google Calendar, Calendly, and Microsoft 365"
  }];
  return <section id="dashboard" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">Track Analytics</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Everything in{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              One Dashboard
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Monitor performance, review call history, and manage your calendar through a seamless interface powered by Airtable.</p>
        </div>

        {/* Feature pills */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {features.map((feature, index) => <div key={index} className="flex items-center gap-3 px-5 py-3 bg-card border border-border rounded-full">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <feature.icon className="w-4 h-4 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-medium text-foreground text-sm">{feature.title}</p>
                <p className="text-xs text-muted-foreground max-w-48">{feature.description}</p>
              </div>
            </div>)}
        </div>

        {/* Dashboard Visual */}
        <div className="relative">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 blur-3xl -z-10 transform scale-95" />
          
          {/* Dashboard Screenshot */}
          <div className="relative rounded-2xl overflow-hidden border border-border shadow-2xl">
            <img src={dashboardScreenshot} alt="Domera Dashboard showing call statistics, appointments, and conversion rates" className="w-full h-auto" />
          </div>

          {/* Calendar integration badges */}
          <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex flex-wrap items-center justify-center gap-3">
            
            
            
          </div>
        </div>
      </div>
    </section>;
};
export default Dashboard;