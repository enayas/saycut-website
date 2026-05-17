import { Link } from "react-router-dom";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-black text-gray-400">
      <div className="max-w-3xl mx-auto px-6 py-16">

        {/* Back Button */}
        <Link
          to="/"
          className="text-sm text-gray-500 hover:text-white transition mb-8 inline-block"
        >
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-white mb-4">
          Terms of Service
        </h1>

        <p className="text-sm text-gray-500 mb-10">
          Effective Date: February 15, 2026
        </p>

        <p className="mb-8">
          These Terms of Service (“Terms”) govern your use of the SayCut
          mobile application (the “App”) operated by SayCut (“we,” “us,” or
          “our”). By using the App, you agree to these Terms.
        </p>

        <Section title="1. Eligibility">
          <p>
            You must meet the minimum age required in your jurisdiction to
            use the App. The App is not intended for children under 13.
          </p>
        </Section>

        <Section title="2. Account Responsibility">
          <p>
            You are responsible for maintaining the confidentiality of your
            account credentials and for all activity under your account.
            You agree to provide accurate information during registration.
          </p>
        </Section>

        <Section title="3. Acceptable Use">
          <p className="mb-3">You agree not to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Use the App for unlawful purposes</li>
            <li>Interfere with or disrupt the App or servers</li>
            <li>Attempt to reverse engineer or exploit the App</li>
            <li>Use automated systems without permission</li>
          </ul>
        </Section>

        <Section title="4. Subscriptions & Billing">
          <p className="mb-3">
            The App offers free and paid subscription tiers billed through
            Apple.
          </p>
          <p>
            Subscriptions automatically renew unless canceled at least 24
            hours before the end of the billing period. You may manage or
            cancel subscriptions through your Apple ID settings. Payments
            are non-refundable except as required by law.
          </p>
        </Section>

        <Section title="5. Usage Limits">
          <p>
            Free and paid tiers include usage limits as described within the
            App. We reserve the right to modify usage limits at any time.
          </p>
        </Section>

        <Section title="6. User Content">
          <p className="mb-3">
            You retain ownership of content you create using the App,
            including video recordings.
          </p>
          <p>
            By using the App, you grant us a limited license to process your
            content solely to provide the App’s functionality. You are
            responsible for ensuring you have the necessary rights to record
            and use any content.
          </p>
        </Section>

        <Section title="7. Intellectual Property">
          <p>
            The App, including its software, branding, and design, is owned
            by SayCut and protected by applicable intellectual property
            laws. You may not copy, modify, distribute, or create derivative
            works without written permission.
          </p>
        </Section>

        <Section title="8. Termination">
          <p>
            We may suspend or terminate access to the App if you violate
            these Terms. You may stop using the App at any time.
          </p>
        </Section>

        <Section title="9. Disclaimer">
          <p>
            The App is provided “as is” and “as available” without warranties
            of any kind. We do not guarantee uninterrupted or error-free
            operation.
          </p>
        </Section>

        <Section title="10. Limitation of Liability">
          <p>
            To the maximum extent permitted by law, SayCut shall not be
            liable for any indirect, incidental, or consequential damages
            arising from your use of the App.
          </p>
        </Section>

        <Section title="11. Changes">
          <p>
            We may update these Terms from time to time. Continued use of
            the App after changes become effective constitutes acceptance
            of the revised Terms.
          </p>
        </Section>

        <div className="border-t border-gray-800 mt-16 pt-6 text-sm text-gray-500">
          Questions? Contact{" "}
          <span className="text-white">team@saycut.app</span>
        </div>
      </div>
    </div>
  );
}

/* Reusable components */

function Section({ title, children }) {
  return (
    <div className="mb-12">
      <h2 className="text-xl font-semibold text-white mb-4">
        {title}
      </h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
}