import { Layout } from "@/components/layout/Layout";

const Legal = () => {
  return (
    <Layout>
      <section className="py-24">
        <div className="container-tight max-w-4xl">
          <h1 className="text-4xl font-bold mb-8">Legal Disclaimer</h1>
          
          <div className="prose prose-gray max-w-none space-y-8">
            <div>
              <h2 className="text-2xl font-semibold mb-4">General Information</h2>
              <p className="text-muted-foreground">
                The information provided on this website is for general informational purposes only. Global Citizen makes no representations or warranties regarding the accuracy of the information provided.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-4">No Legal Advice</h2>
              <p className="text-muted-foreground">
                Nothing on this website constitutes legal, tax, or immigration advice. You should consult with qualified professionals before making any decisions regarding citizenship or residency programs.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-4">Program Information</h2>
              <p className="text-muted-foreground">
                Investment requirements, timelines, and program details are subject to change by the respective governments. We strive to keep information current but cannot guarantee its accuracy at all times.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-semibold mb-4">Privacy Policy</h2>
              <p className="text-muted-foreground">
                We collect personal information only when you voluntarily submit it. Your data is protected and will not be shared with third parties without your consent, except as required by law.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Legal;