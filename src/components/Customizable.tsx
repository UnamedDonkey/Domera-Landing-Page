import { MessageSquare, Workflow, Mic, ArrowRight } from "lucide-react";
const steps = [{
  number: "01",
  icon: MessageSquare,
  title: "Choose Your Greeting",
  description: "Craft the perfect first impression. Set how your AI receptionist introduces your business with a warm, professional greeting that sounds authentically you.",
  visual: "puzzle"
}, {
  number: "02",
  icon: Workflow,
  title: "Build Your Call Flow",
  description: "Design intelligent conversation paths. Map out how calls should be handled, what questions to ask, and how to route callers based on their needs.",
  visual: "flow"
}, {
  number: "03",
  icon: Mic,
  title: "Set Your Voice Style",
  description: "Define your brand's personality. Choose the tone, pace, and style that matches your business, from professional and formal to warm and conversational.",
  visual: "wave"
}];
const Customizable = () => {
  return <section id="customizable" className="relative py-32 overflow-hidden bg-background">
      <div className="container px-4 mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
            Fully{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Customizable
            </span>{" "}
            to Your Business
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">We build your perfect AI receptionist in three simple steps, exactly how you envision it.  </p>
        </div>

        {/* Steps */}
        <div className="max-w-7xl mx-auto space-y-16">
          {steps.map((step, index) => <div key={step.number} className="group relative" style={{
          animationDelay: `${index * 200}ms`
        }}>
              {/* Connecting Line - except for last item */}
              {index < steps.length - 1 && <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-full h-16 w-px bg-gradient-to-b from-primary/40 to-transparent" />}

              {/* Step Container */}
              <div className="relative bg-card rounded-3xl p-8 md:p-12 border border-border/50 shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden">
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Content Grid */}
                <div className="relative grid lg:grid-cols-2 gap-12 items-center">
                  {/* Text Content */}
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="flex items-center gap-4 mb-6">
                      <span className="text-6xl font-bold bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent">
                        {step.number}
                      </span>
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                        <step.icon className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                      {step.title}
                    </h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Visual Metaphor */}
                  <div className={`relative ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    {step.visual === "puzzle" && <div className="relative h-64 flex items-center justify-center">
                        {/* Greeting Editor Interface */}
                        <div className="relative w-full max-w-md">
                          {/* Editor Card */}
                          <div className="bg-card rounded-xl border border-border shadow-2xl overflow-hidden">
                            {/* Editor Header */}
                            <div className="h-10 bg-gradient-to-r from-primary/20 to-accent/20 flex items-center justify-between px-4">
                              <div className="flex items-center gap-2">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
                                <div className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
                              </div>
                              <span className="text-xs text-muted-foreground font-medium">Greeting Editor</span>
                            </div>
                            
                            {/* Editor Content */}
                            <div className="p-5 space-y-4">
                              {/* Input Field with Typing Animation */}
                              <div className="space-y-2">
                                <label className="text-xs text-muted-foreground font-medium">Your Custom Greeting</label>
                                <div className="relative bg-muted/50 rounded-lg p-3 border border-border/50">
                                  <div className="flex items-start gap-2">
                                    <MessageSquare className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                    <p className="text-sm text-foreground">
                                      "Hello! Welcome to <span className="text-primary font-semibold">Acme Corp</span>. How may I assist you today?"
                                    </p>
                                  </div>
                                  {/* Cursor */}
                                  <div className="absolute right-3 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-primary animate-pulse" />
                                </div>
                              </div>
                              
                              {/* Preview Section */}
                              <div className="space-y-2">
                                <label className="text-xs text-muted-foreground font-medium">Live Preview</label>
                                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-4 border border-primary/20">
                                  <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg">
                                      <Mic className="w-5 h-5 text-white" />
                                    </div>
                                    <div className="flex-1">
                                      <p className="text-xs text-muted-foreground mb-1">AI Receptionist</p>
                                      <div className="flex items-center gap-0.5">
                                        {[...Array(3)].map((_, i) => <div key={i} className="w-0.5 bg-primary/70 rounded-full animate-pulse" style={{
                                    height: `${6 + i * 2}px`,
                                    animationDelay: `${i * 0.2}s`
                                  }} />)}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          {/* Floating Elements */}
                          
                          
                        </div>
                      </div>}

                    {step.visual === "flow" && <div className="relative h-64 flex items-center justify-center">
                        {/* Web-style workflow with browser windows */}
                        <div className="relative w-full max-w-lg">
                          <div className="flex items-center justify-between gap-4">
                            {/* Browser Window 1 - Initial State */}
                            <div className="flex-1 bg-card rounded-lg border border-border shadow-xl overflow-hidden">
                              <div className="h-6 bg-gradient-to-r from-primary/20 to-accent/20 flex items-center gap-1.5 px-2">
                                <div className="w-2 h-2 rounded-full bg-red-400/60" />
                                <div className="w-2 h-2 rounded-full bg-yellow-400/60" />
                                <div className="w-2 h-2 rounded-full bg-green-400/60" />
                              </div>
                              <div className="p-4 space-y-2">
                                <div className="h-2 bg-primary/30 rounded w-3/4" />
                                <div className="h-2 bg-muted rounded w-full" />
                                <div className="h-2 bg-muted rounded w-5/6" />
                              </div>
                            </div>
                            
                            <ArrowRight className="w-6 h-6 text-primary animate-pulse flex-shrink-0" />
                            
                            {/* Browser Window 2 - Processing */}
                            <div className="flex-1 bg-card rounded-lg border border-border shadow-xl overflow-hidden">
                              <div className="h-6 bg-gradient-to-r from-accent/20 to-primary/20 flex items-center gap-1.5 px-2">
                                <div className="w-2 h-2 rounded-full bg-red-400/60" />
                                <div className="w-2 h-2 rounded-full bg-yellow-400/60" />
                                <div className="w-2 h-2 rounded-full bg-green-400/60" />
                              </div>
                              <div className="p-4 flex items-center justify-center">
                                <Workflow className="w-8 h-8 text-accent animate-pulse" />
                              </div>
                            </div>
                            
                            <ArrowRight className="w-6 h-6 text-accent animate-pulse flex-shrink-0" style={{
                        animationDelay: '0.3s'
                      }} />
                            
                            {/* Browser Window 3 - Result */}
                            <div className="flex-1 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg border border-primary/30 shadow-2xl overflow-hidden">
                              <div className="h-6 bg-gradient-to-r from-primary to-accent flex items-center gap-1.5 px-2">
                                <div className="w-2 h-2 rounded-full bg-white/80" />
                                <div className="w-2 h-2 rounded-full bg-white/80" />
                                <div className="w-2 h-2 rounded-full bg-white/80" />
                              </div>
                              <div className="p-4 space-y-2">
                                <div className="h-2 bg-gradient-to-r from-primary to-accent rounded w-full" />
                                <div className="h-2 bg-primary/40 rounded w-4/5" />
                                <div className="h-2 bg-accent/40 rounded w-full" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>}

                    {step.visual === "wave" && <div className="relative h-64 flex items-center justify-center">
                        {/* Soft outer glow */}
                        <div className="absolute w-48 h-48 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 blur-2xl" />
                        
                        {/* Voice style card */}
                        <div className="relative bg-card rounded-xl border border-border shadow-xl p-6 w-full max-w-xs">
                          {/* Header */}
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-xs text-muted-foreground font-medium">Voice Style</span>
                            <div className="flex gap-1">
                              <div className="w-2 h-2 rounded-full bg-primary" />
                              <div className="w-2 h-2 rounded-full bg-muted" />
                              <div className="w-2 h-2 rounded-full bg-muted" />
                            </div>
                          </div>
                          
                          {/* Sliders */}
                          <div className="space-y-4">
                            <div className="space-y-1.5">
                              <div className="flex justify-between text-xs">
                                <span className="text-muted-foreground">Tone</span>
                                <span className="text-foreground font-medium">Warm</span>
                              </div>
                              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                                <div className="h-full w-3/4 bg-gradient-to-r from-primary to-accent rounded-full" />
                              </div>
                            </div>
                            
                            <div className="space-y-1.5">
                              <div className="flex justify-between text-xs">
                                <span className="text-muted-foreground">Pace</span>
                                <span className="text-foreground font-medium">Natural</span>
                              </div>
                              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                                <div className="h-full w-1/2 bg-gradient-to-r from-accent to-primary rounded-full" />
                              </div>
                            </div>
                            
                            <div className="space-y-1.5">
                              <div className="flex justify-between text-xs">
                                <span className="text-muted-foreground">Energy</span>
                                <span className="text-foreground font-medium">Friendly</span>
                              </div>
                              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                                <div className="h-full w-2/3 bg-gradient-to-r from-primary to-accent rounded-full" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>}
                  </div>
                </div>
              </div>
            </div>)}
        </div>

        {/* Bottom CTA */}
        
      </div>
    </section>;
};
export default Customizable;