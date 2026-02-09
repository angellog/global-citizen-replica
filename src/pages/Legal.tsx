import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";

const Legal = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, [hash]);

  return (
    <Layout>
      <section className="py-24">
        <div className="container-tight max-w-4xl">
          <h1 className="text-4xl font-bold mb-12">Legal</h1>

          <div className="prose prose-gray max-w-none space-y-16">
            {/* Privacy Policy */}
            <div id="privacy">
              <h2 className="text-2xl font-semibold mb-4">Privacy Policy</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  We collect personal information only when you voluntarily submit it through our
                  contact forms, quiz, or newsletter subscription. This includes your name, email
                  address, phone number, and any messages you send us.
                </p>
                <p>
                  Your data is stored securely and will not be shared with third parties without your
                  consent, except as required by law. We use industry-standard encryption and security
                  measures to protect your information.
                </p>
                <p>
                  You may request access to, correction of, or deletion of your personal data at any
                  time by contacting us.
                </p>
              </div>
            </div>

            {/* Terms of Service */}
            <div id="terms">
              <h2 className="text-2xl font-semibold mb-4">Terms of Service</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  By using this website, you agree to these terms of service. The information provided
                  on this website is for general informational purposes only and does not constitute
                  legal, tax, or immigration advice.
                </p>
                <p>
                  Global Citizen reserves the right to modify or discontinue any service at any time
                  without notice. We are not liable for any loss or damage arising from your use of
                  this website or reliance on its content.
                </p>
                <p>
                  You agree not to reproduce, duplicate, or exploit any portion of this website
                  without express written permission.
                </p>
              </div>
            </div>

            {/* Disclaimer */}
            <div id="disclaimer">
              <h2 className="text-2xl font-semibold mb-4">Disclaimer</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Nothing on this website constitutes legal, tax, or immigration advice. You should
                  consult with qualified professionals before making any decisions regarding
                  citizenship or residency programs.
                </p>
                <p>
                  Investment requirements, timelines, and program details are subject to change by the
                  respective governments. We strive to keep information current but cannot guarantee
                  its accuracy at all times.
                </p>
                <p>
                  Global Citizen makes no representations or warranties regarding the accuracy,
                  completeness, or suitability of the information provided.
                </p>
              </div>
            </div>

            {/* Cookie Policy */}
            <div id="cookies">
              <h2 className="text-2xl font-semibold mb-4">Cookie Policy</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  This website uses cookies and similar technologies to enhance your browsing
                  experience, analyze site traffic, and serve personalized content.
                </p>
                <p>
                  Essential cookies are required for the site to function properly. Analytics cookies
                  help us understand how visitors interact with our website. You can manage your cookie
                  preferences through your browser settings.
                </p>
                <p>
                  By continuing to use this site, you consent to our use of cookies as described in
                  this policy.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Legal;
