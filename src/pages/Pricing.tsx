import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Check, Phone, Clock, TrendingUp, Users, Zap, Calendar, Headphones, Shield, ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
const Pricing = () => {
  return <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated gradient accents */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-primary/20 via-[hsl(190_85%_50%)]/15 to-transparent rounded-full blur-3xl animate-pulse pointer-events-none" />
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-gradient-to-r from-primary/15 via-[hsl(350_85%_60%)]/10 to-transparent rounded-full blur-3xl animate-pulse pointer-events-none" style={{
      animationDelay: '1s'
    }} />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-gradient-to-t from-[hsl(190_85%_50%)]/15 via-primary/10 to-transparent rounded-full blur-3xl animate-pulse pointer-events-none" style={{
      animationDelay: '2s'
    }} />
      
      <Navbar />
      
      <main className="pt-24 pb-16">
        {/* Hero Section */}
        <section className="container px-4 mx-auto mb-20">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Never Miss Another{" "}
              <span className="bg-gradient-to-r from-primary to-[hsl(190_85%_50%)] bg-clip-text text-transparent">
                High-Value Call
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Domera answers, qualifies, and books your inbound calls automatically, 
              so your service business captures revenue around the clock.
            </p>
            
          </div>
        </section>

        {/* Value Justification */}
        <section className="container px-4 mx-auto mb-24">
          
        </section>

        {/* Pricing Plans */}
        <section className="container px-4 mx-auto mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Coverage Plans</h2>
            
          </div>

          <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Starter Coverage */}
            <div className="relative bg-card border border-border rounded-2xl p-6 md:p-8 flex flex-col">
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">Starter Coverage</h3>
                <p className="text-muted-foreground text-sm">
                  For businesses receiving fewer than ~500 inbound calls monthly
                </p>
              </div>

              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-1">Most businesses invest</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold md:text-4xl">$800 – 1,500</span>
                  <span className="text-muted-foreground text-base">/mo</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Ideal for small teams testing automated call handling
                </p>
              </div>

              <div className="space-y-3 mb-8 flex-grow">
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Every call answered, 24/7</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Appointment booking to your calendar</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Professional AI voice trained on your business</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Basic call qualification</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Standard support</span>
                </div>
              </div>

              <Button variant="outline-subtle" size="lg" className="w-full" asChild>
                <Link to="/demo-request" state={{ from: 'pricing' }}>
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* Core Coverage Plan */}
            <div className="relative bg-gradient-to-br from-primary/5 to-primary/10 border border-border rounded-2xl p-6 md:p-8 flex flex-col">
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">Core Coverage</h3>
                <p className="text-muted-foreground text-sm">
                  For businesses with consistent inbound demand and growth goals
                </p>
              </div>

              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-1">Typically ranges from</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold md:text-3xl">$1,500 –$2,200</span>
                  <span className="text-muted-foreground text-base">/mo</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  One closed job typically covers the monthly cost
                </p>
              </div>

              <div className="space-y-3 mb-8 flex-grow">
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Everything in Starter</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Real-time appointment booking</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Advanced call qualification and objection handling</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Calendar and CRM syncing</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Ongoing tuning and dedicated support</span>
                </div>
              </div>

              <Button size="lg" className="w-full" asChild>
                <Link to="/demo-request" state={{ from: 'pricing' }}>
                  Get started 
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            {/* High Volume Plan */}
            <div className="relative bg-card border border-border rounded-2xl p-6 md:p-8 flex flex-col">
              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">High Volume Coverage</h3>
                <p className="text-muted-foreground text-sm">
                  For operations handling ~1,000 to 1,500+ inbound calls monthly
                </p>
              </div>

              <div className="mb-6">
                <p className="text-sm text-muted-foreground mb-1">Starting at</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold md:text-3xl">$3,000+</span>
                  <span className="text-muted-foreground text-base">/mo</span>
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  Pricing scales based on complexity and volume
                </p>
              </div>

              <div className="space-y-3 mb-8 flex-grow">
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Everything in Core Coverage</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Priority capacity for high call volumes</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Scale-safe infrastructure</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Proactive monitoring and alerts</span>
                </div>
                <div className="flex items-start gap-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">Faster tuning and priority support</span>
                </div>
              </div>

              <Button variant="outline-subtle" size="lg" className="w-full" asChild>
                <Link to="/demo-request" state={{ from: 'pricing' }}>
                  Get started 
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Pricing Philosophy */}
        <section className="container px-4 mx-auto mb-24">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">How Pricing Works</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-muted/30 border border-border rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">No Call or Minute Limits</h3>
                <p className="text-sm text-muted-foreground">
                  Domera does not price by calls or minutes. Plans are designed around reliability and outcomes.
                </p>
              </div>
              <div className="bg-muted/30 border border-border rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Capacity Scales With You</h3>
                <p className="text-sm text-muted-foreground">
                  As your business grows, coverage capacity expands. No surprise overages or nickel-and-diming.
                </p>
              </div>
              <div className="bg-muted/30 border border-border rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Headphones className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Built Around Your Business</h3>
                <p className="text-sm text-muted-foreground">
                  Pricing reflects your actual needs, not arbitrary tiers. We work with you to find the right fit.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="container px-4 mx-auto mb-24">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
              Why Businesses Choose Domera
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* Traditional Receptionist */}
              <div className="bg-muted/30 border border-border rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Users className="h-6 w-6 text-muted-foreground" />
                  <h3 className="text-xl font-semibold text-muted-foreground">Hiring a Receptionist</h3>
                </div>
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="text-destructive font-bold">×</span>
                    <span>$35,000 to $50,000+ per year including salary, benefits, and payroll costs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-destructive font-bold">×</span>
                    <span>Limited to business hours</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-destructive font-bold">×</span>
                    <span>Time off, sick days, and turnover</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-destructive font-bold">×</span>
                    <span>Inconsistent call handling during busy periods</span>
                  </li>
                  
                </ul>
              </div>

              {/* Domera */}
              <div className="bg-gradient-to-br from-primary/5 to-primary/10 border-2 border-primary/30 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Zap className="h-6 w-6 text-primary" />
                  <h3 className="text-xl font-semibold">Domera</h3>
                </div>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Predictable monthly investment, typically far below the average receptionist</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Always on call coverage</span>
                  </li>
                  
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Consistent, professional call handling</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Built to scale with inbound demand</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="container px-4 mx-auto mb-24">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
              Frequently Asked Questions
            </h2>
            
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="call-limit" className="border-border">
                <AccordionTrigger className="text-left text-lg hover:no-underline">
                  Is there a hard call limit?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base">
                  No. Plans are built around typical usage patterns, not strict caps. 
                  Normal fluctuations are expected and accommodated. We work with you 
                  to ensure coverage matches your business reality.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="volume-spike" className="border-border">
                <AccordionTrigger className="text-left text-lg hover:no-underline">
                  What happens if my call volume spikes?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base">
                  We handle it. Seasonal surges, marketing campaigns, or unexpected 
                  demand are part of running a business. If sustained growth pushes 
                  you into a higher tier, we will have a conversation about upgrading 
                  your plan.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="contract" className="border-border">
                <AccordionTrigger className="text-left text-lg hover:no-underline">
                  Is there a contract?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base">
                  Month-to-month is available, though most clients opt for an annual 
                  commitment for better pricing. There is no long-term lock-in required 
                  to get started.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="onboarding" className="border-border">
                <AccordionTrigger className="text-left text-lg hover:no-underline">
                  How quickly can I get started?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base">
                  Most businesses are live within one to two weeks. Onboarding includes 
                  workflow setup, business specific customization, calendar integration, 
                  and thorough testing to ensure everything runs smoothly before going live.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Final CTA */}
        
      </main>
      <Footer />
    </div>;
};
export default Pricing;