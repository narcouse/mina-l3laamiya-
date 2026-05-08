import Section from '../components/Section';

export default function Terms() {
  return (
    <div className="pt-20">
      <Section className="bg-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-navy mb-10">Terms of Service</h1>
          <div className="prose prose-lg text-gray-600 space-y-8">
            <p className="font-bold text-navy">Last Updated: May 8, 2026</p>
            
            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-navy">1. Acceptance of Terms</h2>
              <p>
                By accessing and using afnanellc.blog ("the Website"), you agree to comply with and be bound by these Terms of Service. If you do not agree to these terms, please do not use the Website.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-navy">2. Services Offered</h2>
              <p>
                AFNANE LLC provides digital services including but not limited to web development, digital marketing, branding, and strategic consulting. All services provided are subject to individual agreements and contracts.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-navy">3. Intellectual Property</h2>
              <p>
                The content, design, logo, and all other intellectual property on this Website are owned by AFNANE LLC. You may not reproduce, distribute, or otherwise use these materials without our express written consent.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-navy">4. User Conduct</h2>
              <p>
                You agree to use the Website only for lawful purposes and in a manner that does not infringe the rights of others or restrict their use of the Website. Prohibited behavior includes harassing or causing distress to any person or transmitting obscene or offensive content.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-navy">5. Limitation of Liability</h2>
              <p>
                AFNANE LLC will not be liable for any damages, including but not limited to direct, indirect, incidental, or consequential damages, arising out of the use or inability to use the Website or its services.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-navy">6. Governing Law</h2>
              <p>
                These Terms of Service are governed by the laws of the State of Montana, without regard to its conflict of law principles.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-navy">7. Changes to Terms</h2>
              <p>
                We reserve the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting to the Website.
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold text-navy">8. Contact Information</h2>
              <p>
                For questions regarding these Terms of Service, please contact us at:<br/>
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
