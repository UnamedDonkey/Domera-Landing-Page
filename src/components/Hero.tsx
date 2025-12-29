import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, Calendar, CheckCircle, Sparkles, Clock, TrendingUp, Shield, Mic, PhoneCall } from "lucide-react";
const Hero = () => {
  return <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-primary/5">
      {/* Animated gradient background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/20 via-accent/10 to-transparent animate-gradient" />
      </div>
      
      {/* Floating gradient orbs */}
      <div className="absolute top-20 left-10 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-accent/15 rounded-full blur-[140px] animate-pulse-glow" style={{
      animationDelay: '2s'
    }} />

      {/* Content */}
      <div className="container relative z-10 px-4 py-32 mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Main content */}
            <div className="space-y-8 animate-slide-up">
              {/* Value hook */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 backdrop-blur-sm">
                <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-sm font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Turn Every Call Into Revenue
                </span>
              </div>

              {/* Main headline */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                Your AI Receptionist That{" "}
                <span className="bg-gradient-to-r from-[hsl(219_98%_60%)] via-[hsl(218_100%_68%)] via-[hsl(355_97%_60%)] to-[hsl(356_100%_72%)] bg-clip-text text-transparent animate-gradient">
                  Never Sleeps
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">Domera's AI answers, qualifies, and books appointments instantly—so you never lose a customer to a missed a call again.</p>

              {/* Benefit list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Clock className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium">24/7 Availability</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium">3x More Bookings</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-accent" />
                  </div>
                  <span className="font-medium">Fully Customizable</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-accent" />
                  </div>
                  <span className="font-medium">Zero Missed Calls</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="flex justify-start">
                <Button variant="hero" size="lg" className="text-lg px-12 py-5 h-auto w-full sm:w-auto sm:min-w-[400px] group relative overflow-hidden transition-all hover:scale-105 hover:shadow-2xl" asChild>
                  <Link to="/demo-request">
                    <span className="relative z-10 flex items-center gap-2">
                      <Calendar className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      Request a Demo
                    </span>
                  </Link>
                </Button>
              </div>
            </div>

            {/* Right: Floating UI elements */}
            <div className="relative h-[600px] hidden lg:block">
              {/* Main call interface card */}
              <div className="absolute top-12 right-0 w-80 bg-card/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 p-6 animate-float">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <PhoneCall className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold">Incoming Call</div>
                    <div className="text-sm text-muted-foreground">Kitchen Renovation Lead</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span>AI is speaking...</span>
                  </div>
                  <div className="bg-primary/10 rounded-lg p-3 text-sm">
                    "I can help schedule your free estimate. What dates work best for you?"
                  </div>
                </div>
              </div>

              {/* AI voice waveform card */}
              <div className="absolute bottom-40 left-0 w-64 bg-card/80 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 p-5 animate-float-delayed">
                <div className="flex items-center gap-2 mb-3">
                  <Mic className="w-5 h-5 text-accent" />
                  <span className="font-semibold text-sm">AI Voice Active</span>
                </div>
                <div className="flex items-end justify-between gap-1 h-16">
                  {[40, 60, 80, 60, 90, 70, 50, 80, 60, 70, 85, 65].map((height, i) => <div key={i} className="flex-1 bg-gradient-to-t from-accent to-primary rounded-full animate-pulse" style={{
                  height: `${height}%`,
                  animationDelay: `${i * 0.1}s`
                }} />)}
                </div>
              </div>

              {/* Success notification */}
              

              {/* Stats card */}
              <div className="absolute bottom-8 right-10 w-56 bg-card/80 backdrop-blur-xl rounded-xl shadow-2xl border border-border/50 p-4">
                <div className="text-sm font-medium text-muted-foreground mb-2">Today's Performance</div>
                <div className="flex items-end gap-4">
                  <div>
                    <div className="text-3xl font-bold text-primary">47</div>
                    <div className="text-xs text-muted-foreground">Calls Handled</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-accent">32</div>
                    <div className="text-xs text-muted-foreground">Booked</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;