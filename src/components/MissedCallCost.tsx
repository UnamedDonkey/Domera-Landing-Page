import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, TrendingDown } from "lucide-react";
const MissedCallCost = () => {
  return <section className="py-24 md:py-32 bg-gradient-to-b from-destructive/5 via-background to-background relative overflow-hidden">
      {/* Animated warning glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-gradient-to-b from-destructive/10 to-transparent blur-[80px]" />

      <div className="container px-4 mx-auto relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Counter animation */}
          <div className="mb-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-destructive/10 border border-destructive/20 text-destructive">
              <TrendingDown className="w-4 h-4" />
              <span className="text-sm font-medium">The Hidden Cost of Missed Calls</span>
            </div>
          </div>

          {/* Main stat */}
          <div className="space-y-6 mb-12">
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold animate-[fade-in_0.6s_ease-out_0.1s_both]">
              <span className="text-foreground">Just </span>
              <span className="relative inline-block">
                <span className="bg-gradient-to-r from-destructive to-destructive/70 bg-clip-text text-transparent">
                  1 missed call
                </span>
                <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-destructive to-destructive/50 rounded-full animate-pulse" />
              </span>
            </h2>
            
            <p className="text-2xl md:text-3xl lg:text-4xl text-muted-foreground font-light animate-[fade-in_0.6s_ease-out_0.3s_both]">
              per month could cost you
            </p>
            
            <div className="animate-[fade-in_0.6s_ease-out_0.5s_both]">
              <span className="text-5xl md:text-6xl lg:text-8xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-pulse">
                $5,000+
              </span>
              <p className="text-lg text-muted-foreground mt-2">in lost revenue annually</p>
            </div>
          </div>

          {/* Supporting stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4 animate-[fade-in_0.6s_ease-out_0.7s_both]">
            <div className="p-6 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm">
              <p className="text-3xl md:text-4xl font-bold text-foreground mb-2">85%</p>
              <p className="text-sm text-muted-foreground">of callers won't call back if unanswered</p>
            </div>
            <div className="p-6 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm">
              <p className="text-3xl md:text-4xl font-bold text-foreground mb-2">70%</p>
              <p className="text-sm text-muted-foreground">will call a competitor instead</p>
            </div>
            <div className="p-6 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm">
              <p className="text-3xl md:text-4xl font-bold text-foreground mb-2">24/7</p>
              <p className="text-sm text-muted-foreground">coverage eliminates this risk</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground/60 italic mb-12 animate-[fade-in_0.6s_ease-out_0.8s_both]">*Based on industry studies</p>

          {/* CTA */}
          <div className="animate-[fade-in_0.6s_ease-out_0.9s_both]">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-10 py-7 h-auto shadow-lg hover:shadow-primary/25 transition-all duration-300 font-semibold gap-3 hover:scale-105" asChild>
              <Link to="/demo-request">
                <Phone className="w-5 h-5" />
                See Domera In Action
              </Link>
            </Button>
            <p className="text-sm text-muted-foreground mt-4">Free demo • No payment required</p>
          </div>
        </div>
      </div>
    </section>;
};
export default MissedCallCost;