import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
const PrivacyPolicy = () => {
  return <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-24 md:py-32">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed">Domera collects limited business and caller information, such as phone numbers, call recordings or transcripts, scheduling details, and basic contact information, solely to provide call handling and appointment booking services. This data is used only to operate, improve, and support our service, including call routing, booking appointments, performance monitoring, and customer support. Contact information such as email addresses may also be used to send service related updates, follow up communications, or marketing messages related to Domera. Users may opt out of marketing communications at any time. Domera uses trusted third-party service providers to deliver functionality such as telephony, automation, voice processing, and scheduling, and data may be processed by these providers only as necessary to operate the service. Call recordings or transcripts may be collected where permitted by law for service delivery, quality assurance, and operational purposes. Domera does not sell personal data and does not use customer data for advertising purposes. Reasonable security measures are taken to protect your information, though no system can be guaranteed to be fully secure. Data is retained only as long as necessary to provide the service or to meet legal requirements. If you would like to request access to or deletion of your data, please contact Domera directly at contact@domera.ai. By using the Domera website or services, you accept this Privacy Policy. This policy may be updated from time to time, and the current version will always be available on this page.</p>
          <p className="text-muted-foreground/60 text-sm mt-8">
            Last updated: December 2024
          </p>
        </div>
      </main>
      <Footer />
    </div>;
};
export default PrivacyPolicy;