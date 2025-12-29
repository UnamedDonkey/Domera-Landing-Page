import { Clock, Phone, Zap, Shield, Moon, PhoneIncoming } from "lucide-react";
const AlwaysAnswered = () => {
  return <section id="call-answering" className="relative py-24 overflow-hidden bg-gradient-to-b from-background to-primary/5">
      {/* Background effects */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] animate-pulse-glow" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[120px] animate-pulse-glow" style={{
      animationDelay: '3s'
    }} />
      
      <div className="container relative z-10 px-4 mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div className="space-y-8 animate-slide-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 backdrop-blur-sm">
              <Clock className="w-4 h-4 text-primary animate-pulse" />
              <span className="text-sm font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                24/7 Availability
              </span>
            </div>

            {/* Headline */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight">
              Always Answered.{" "}
              <span className="bg-gradient-to-r from-[hsl(219_98%_60%)] via-[hsl(355_97%_60%)] to-[hsl(356_100%_72%)] bg-clip-text text-transparent animate-gradient">
                Any Hour.
              </span>
            </h2>

            {/* Supporting paragraph */}
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg">Domera's AI receptionist responds instantly day or night including weekends and holidays. Never lose another lead to voicemail or after hours silence.</p>

            {/* Bullet points */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <span className="font-semibold text-foreground">Rock-Solid Reliability</span>
                  <p className="text-sm text-muted-foreground">99.9% uptime with enterprise-grade infrastructure</p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent/20 to-accent/5 border border-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <span className="font-semibold text-foreground">Zero Missed Calls</span>
                  <p className="text-sm text-muted-foreground">Every call answered on the first ring</p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <span className="font-semibold text-foreground">Instant Lead Response</span>
                  <p className="text-sm text-muted-foreground">Qualify and book appointments in under 5 minutes</p>
                </div>
              </div>

              
            </div>
          </div>

          {/* Right: Visual mockup */}
          <div className="relative h-[550px] hidden lg:block">
            {/* Main card - Late night call interface */}
            <div className="absolute top-8 right-0 w-[340px] bg-card/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-border/50 overflow-hidden animate-float">
              {/* Header with time */}
              <div className="bg-gradient-to-r from-primary/20 to-accent/20 px-6 py-4 border-b border-border/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Moon className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-muted-foreground">Late Night Call</span>
                  </div>
                  <span className="text-sm font-mono text-primary">2:47 AM</span>
                </div>
              </div>
              
              {/* Call content */}
              <div className="p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/30">
                    <PhoneIncoming className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-lg">Incoming Call</div>
                    <div className="text-sm text-muted-foreground">Emergency Plumbing Lead</div>
                  </div>
                </div>

                {/* Status indicator */}
                <div className="flex items-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-green-500 font-medium">AI Receptionist Active</span>
                </div>

                {/* AI response bubble */}
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-4 border border-primary/20">
                  <p className="text-sm leading-relaxed">“Hi, thanks for calling. I understand you’re having an HVAC issue. Let me get you scheduled with a technician right away.”</p>
                </div>

                {/* Action taken */}
                <div className="bg-card rounded-lg p-3 border border-border/50">
                  <div className="text-xs text-muted-foreground mb-1">Action Taken</div>
                  <div className="text-sm font-medium text-accent">✓ Appointment booked for 6:00 AM</div>
                </div>
              </div>
            </div>

            {/* Floating stats card */}
            <div className="absolute bottom-12 left-0 w-64 bg-card/90 backdrop-blur-xl rounded-xl shadow-2xl border border-border/50 p-5 animate-float-delayed">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Clock className="w-4 h-4 text-white" />
                </div>
                <span className="font-semibold text-sm">After-Hours Stats</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-2xl font-bold text-primary">42</div>
                  <div className="text-xs text-muted-foreground">Night Calls</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent">98%</div>
                  <div className="text-xs text-muted-foreground">Converted</div>
                </div>
              </div>
            </div>

            {/* Glowing accent orb */}
            <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-gradient-to-br from-primary/40 to-accent/40 rounded-full blur-[60px] animate-pulse-glow" />
          </div>
        </div>
      </div>
    </section>;
};
export default AlwaysAnswered;