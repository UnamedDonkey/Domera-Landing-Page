import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SwipeButton from "@/components/SwipeButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Phone, Mail, User, Sparkles } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
const formSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Please enter a valid email").max(255, "Email must be less than 255 characters"),
  phone: z.string().trim().min(10, "Please enter a valid phone number").max(20, "Phone number is too long")
});
const TryItOut = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    phone?: string;
  }>({});
  const {
    toast
  } = useToast();

  const formatPhoneNumber = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 10);
    if (digits.length === 0) return '';
    if (digits.length <= 3) return `(${digits}`;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(formatPhoneNumber(e.target.value));
  };

  // Real-time validation check
  const isFormValid = formSchema.safeParse({
    name,
    email,
    phone
  }).success;
  const handleSwipeComplete = async () => {
    setErrors({});
    const result = formSchema.safeParse({
      name,
      email,
      phone
    });
    if (!result.success) {
      const fieldErrors: {
        name?: string;
        email?: string;
        phone?: string;
      } = {};
      result.error.errors.forEach(err => {
        const field = err.path[0] as "name" | "email" | "phone";
        fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setIsSubmitting(true);
    try {
      const payload = { name, email, phone };
      const response = await fetch("https://hook.us2.make.com/mw9pgy3nmoj2org382wz8mrj7q6a4fxk", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const text = await response.text().catch(() => "");
        toast({
          title: "Request failed",
          description: `Failed to send demo request. ${response.status} ${response.statusText} ${text}`
        });
        setIsSubmitting(false);
        return;
      }

      toast({
        title: "Demo Request Received!",
        description: "Our AI will call you shortly to demonstrate its capabilities."
      });

      setName("");
      setEmail("");
      setPhone("");
    } catch (err) {
      toast({
        title: "Network error",
        description: "Could not send demo request. Please try again later."
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  return <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-32 pb-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">Live Demo</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Experience Our{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  AI Receptionist
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0">
                Enter your details and receive a live call from our AI. Experience how it handles real customer conversations firsthand.
              </p>
              
            </div>

            {/* Right Form */}
            <div className="bg-card border border-border rounded-2xl p-8 shadow-xl">
              <h2 className="text-2xl font-bold mb-2">Request Your Demo Call</h2>
              <p className="text-muted-foreground mb-6">
                Fill in your details and our AI will call you shortly.
              </p>
              
              <div className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input id="name" placeholder="John Doe" value={name} onChange={e => setName(e.target.value)} className="pl-10" />
                  </div>
                  {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input id="email" type="email" placeholder="john@example.com" value={email} onChange={e => setEmail(e.target.value)} className="pl-10" />
                  </div>
                  {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input id="phone" type="tel" placeholder="(555) 123-4567" value={phone} onChange={handlePhoneChange} className="pl-10" />
                  </div>
                  {errors.phone && <p className="text-sm text-destructive">{errors.phone}</p>}
                </div>

                <SwipeButton onSwipeComplete={handleSwipeComplete} disabled={!isFormValid || isSubmitting} isLoading={isSubmitting} />
              </div>

              <p className="text-xs text-muted-foreground text-center mt-4">By submitting this form, you agree to receive communications from Domera and acknowledge our Terms of Service and Privacy Policy. You can unsubscribe at any time.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>;
};
export default TryItOut;