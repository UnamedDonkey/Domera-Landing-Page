import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, ArrowLeft, Calendar, BarChart3, User, Mail, MessageSquare } from "lucide-react";

const DemoRequest = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const cameFromPricing = location.state?.from === 'pricing';
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    callVolume: "",
    message: ""
  });
  const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isValidPhone = (phone: string) => phone.replace(/\D/g, '').length >= 10;
  const isFormValid = formData.name.trim().length > 0 && isValidEmail(formData.email) && isValidPhone(formData.phone);

  const formatPhoneNumber = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 10);
    if (digits.length === 0) return '';
    if (digits.length <= 3) return `(${digits}`;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setFormData({ ...formData, phone: formatted });
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) return;
    
    // Prepare data for webhook
    const webhookData = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      ...(formData.callVolume && { call_volume: formData.callVolume }),
      ...(formData.message && { message: formData.message })
    };
    
    // Send data to webhook
    fetch('https://hook.us2.make.com/e7eyrgmn1x22sow6w2zgi50383c3gkv7', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(webhookData)
    }).then(() => {
      // Create Calendly URL with pre-filled user information
      const calendlyUrl = new URL('https://calendly.com/gontaruka28/30min');
      calendlyUrl.searchParams.append('back', '1');
      calendlyUrl.searchParams.append('month', '2025-12');
      calendlyUrl.searchParams.append('name', formData.name);
      calendlyUrl.searchParams.append('email', formData.email);
      
      // Redirect to Calendly
      window.location.href = calendlyUrl.toString();
    }).catch((error) => {
      console.error('Error sending webhook:', error);
    });
  };

  const handleBack = () => {
    if (cameFromPricing) {
      navigate('/pricing');
    } else {
      navigate('/');
    }
    window.scrollTo(0, 0);
  };

  return <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-32 pb-20">
        <div className="container px-4 mx-auto">
          <div className="max-w-2xl mx-auto">
            {/* Back Link */}
            <button onClick={handleBack} className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8">
              <ArrowLeft className="w-4 h-4" />
              {cameFromPricing ? 'Back to Pricing' : 'Back to Home'}
            </button>

            {/* Header */}
            <div className="text-center mb-12">
              
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Request a Demo
              </h1>
              
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6 bg-card border border-border rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="flex items-center gap-2">
                    <User className="w-4 h-4 text-muted-foreground" />
                    Full Name
                  </Label>
                  <Input id="name" type="text" placeholder="John Smith" value={formData.name} onChange={e => setFormData({
                  ...formData,
                  name: e.target.value
                })} required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    Email Address
                  </Label>
                  <Input id="email" type="email" placeholder="john@company.com" value={formData.email} onChange={e => setFormData({
                  ...formData,
                  email: e.target.value
                })} required />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="phone" className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    Phone Number
                  </Label>
                  <Input id="phone" type="tel" placeholder="(555) 123-4567" value={formData.phone} onChange={handlePhoneChange} required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="callVolume" className="flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-muted-foreground" />
                    Estimated Call Volume (Optional)
                  </Label>
                  <Select value={formData.callVolume} onValueChange={value => setFormData({
                  ...formData,
                  callVolume: value
                })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your estimated call volume" />
                    </SelectTrigger>
                    <SelectContent position="item-aligned">
                      <SelectItem value="under-300">Under ~300 calls per month</SelectItem>
                      <SelectItem value="300-600">300–600 calls per month</SelectItem>
                      <SelectItem value="600-1500">600–1,500 calls per month</SelectItem>
                      <SelectItem value="1500-plus">1,500+ calls per month</SelectItem>
                      <SelectItem value="not-sure">Not sure yet</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-muted-foreground" />
                  Message (Optional)
                </Label>
                <Textarea id="message" placeholder="Tell us about your business and what you're looking for..." value={formData.message} onChange={e => setFormData({
                ...formData,
                message: e.target.value
              })} rows={4} />
              </div>

              <Button type="submit" size="lg" className="w-full gap-2 transition-opacity" disabled={!isFormValid}>
                <Calendar className="w-5 h-5" />
                 Schedule Your Demo
              </Button>

              
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>;
};
export default DemoRequest;