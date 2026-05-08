import Section from '../components/Section';

export default function Privacy() {
  return (
    <div className="pt-20">
      <Section className="bg-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-navy mb-10">Privacy Policy</h1>
          <div className="prose prose-lg text-gray-600 space-y-8">
            <p className="font-bold text-navy">Effective Date: May 8, 2026</p>
            <p>
              At AFNANE LLC ("we", "our", or "us"), we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your data when you visit our website afnanellc.blog.
            </p>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-navy">1. Information We Collect</h2>
              <p>
                We may collect personal information that you provide to us when you:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Fill out a contact form or request a quote</li>
                <li>Subscribe to our newsletter</li>
                <li>Communicate with us via email or other channels</li>
              </ul>
              <p>
                This information may include your name, email address, phone number, company name, and details about your project or inquiry.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-navy">2. How We Use Your Information</h2>
              <p>We use the information we collect to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Respond to your inquiries and provide requested services</li>
                <li>Send you marketing communications and updates (with your consent)</li>
                <li>Analyze website usage to improve our user experience</li>
                <li>Maintain the security and integrity of our website</li>
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-navy">3. Cookies and Tracking</h2>
              <p>
                Our website uses cookies and similar tracking technologies to enhance your browsing experience and collect information about how you use our site. You can manage your cookie preferences through your browser settings.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-navy">4. Data Sharing and Disclosure</h2>
              <p>
                We do not sell or rent your personal information to third parties. We may share your data with trusted service providers who assist us in operating our website or conducting our business, provided they agree to keep this information confidential.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-navy">5. Data Security</h2>
              <p>
                We implement a variety of security measures to maintain the safety of your personal information. However, no method of transmission over the internet or electronic storage is 100% secure.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-navy">6. Your Rights</h2>
              <p>
                You have the right to access, correct, or delete your personal information. To exercise these rights, please contact us at the email address provided below.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-navy">7. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact us at:<br/>
                Email: contact@afnanellc.blog<br/>
                Address: 1001 S MAIN ST STE 600, KALISPELL, MT 59901
              </p>
            </section>
          </div>
        </div>
      </Section>
    </div>
  );
}
