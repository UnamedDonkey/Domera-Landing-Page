import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
const TermsOfService = () => {
  return <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-8">
            Terms of Service
          </h1>
          
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-6">
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Overview</h2>
              <p className="leading-relaxed">
                Domera provides AI-powered call handling and appointment booking services designed to help businesses manage incoming calls, schedule appointments, and improve customer communication. By using our website or services, you agree to these Terms of Service. These Terms govern your access to and use of Domera's platform, tools, and related services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Service Description</h2>
              <p className="leading-relaxed">
                Domera offers automated call answering, appointment scheduling, and related communication services tailored to your business needs. Service availability, performance, and results may vary based on factors outside Domera's control, including but not limited to call volume, your business operations, advertising activity, customer behavior, and the performance of third-party systems such as telephony providers and calendar integrations. Domera does not guarantee specific business outcomes, revenue increases, or appointment volume, as these depend on many variables unique to your business.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Payment and Billing</h2>
              <p className="leading-relaxed">
                Services are provided on a subscription basis, with fees billed in advance according to the plan you select. Specific pricing, billing cycles, and plan details are agreed upon separately during your onboarding or subscription setup. Payments are non-refundable except as required by applicable law. You are responsible for providing accurate billing information and ensuring timely payment. Domera reserves the right to suspend or limit services in the event of non-payment.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Acceptable Use</h2>
              <p className="leading-relaxed">The service is intended for normal business use consistent with what was discussed during onboarding. If your usage is excessive, abusive, or materially different from what was agreed, Domera may reach out to discuss adjustments, or may modify, suspend, or terminate your access to the service. You agree not to use the service for any unlawful purpose, to harass or deceive others, or in any way that could damage, disable, or impair Domera's systems or interfere with other customers' use of the service. Domera retains all rights to its platform, systems, and underlying technology, while customers retain ownership of their business data.</p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Limitation of Liability</h2>
              <p className="leading-relaxed">
                The service is provided on an "as is" and "as available" basis without warranties of any kind, express or implied, beyond those required by law. Domera does not warrant that the service will be uninterrupted, error-free, or meet your specific expectations. To the fullest extent permitted by law, Domera is not responsible for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, revenue, data, or business opportunities, arising from your use of the service or inability to use the service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Suspension and Termination</h2>
              <p className="leading-relaxed">
                Domera may suspend or terminate your access to the service if you violate these Terms, engage in misuse of the platform, fail to pay applicable fees, or for any other reason consistent with these Terms and applicable law. You may cancel your subscription according to the terms of your service agreement. Upon termination, your access to the service will end, and Domera may delete your data in accordance with our Privacy Policy and applicable data retention requirements.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Governing Law</h2>
              <p className="leading-relaxed">
                This agreement is governed by the laws of the United States and the applicable state in which Domera operates.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Changes to These Terms</h2>
              <p className="leading-relaxed">
                Domera may update these Terms of Service from time to time to reflect changes in our services, legal requirements, or business practices. When we make changes, we will update the "Last updated" date at the bottom of this page. Your continued use of the service after any changes constitutes your acceptance of the updated Terms. We encourage you to review this page periodically to stay informed.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Contact Us</h2>
              <p className="leading-relaxed">
                If you have any questions about these Terms of Service, please contact us at{" "}
                <a className="text-primary hover:underline" href="mailto:support@domera.app">support@domera.app</a>
                .
              </p>
            </section>

            <p className="text-sm text-muted-foreground/70 pt-8 border-t border-border">
              Last updated: December 2024
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>;
};
export default TermsOfService;