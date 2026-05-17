import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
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
          Privacy Policy
        </h1>

        <p className="text-sm text-gray-500 mb-10">
          Effective Date: February 15, 2026
        </p>

        <p className="mb-8">
          SayCut (“we,” “us,” or “our”) operates the SayCut mobile application
          (the “App”). This Privacy Policy explains how we collect, use, and
          protect your information.
        </p>

        <Section title="1. Information We Collect">
          <SubTitle>Information You Provide</SubTitle>
          <ul className="list-disc pl-6 space-y-1">
            <li>Name</li>
            <li>Phone number (OTP authentication)</li>
            <li>Feedback</li>
          </ul>

          <SubTitle>Automatically Collected</SubTitle>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              Audio streamed in real time for voice command detection (not
              permanently stored)
            </li>
            <li>
              Video recordings temporarily stored for processing and export
            </li>
            <li>Recording session metadata</li>
            <li>Device information and IP address</li>
          </ul>

          <SubTitle>We Do Not Collect</SubTitle>
          <ul className="list-disc pl-6 space-y-1">
            <li>Precise location data</li>
            <li>Contacts or address book data</li>
            <li>Payment information (processed by Apple)</li>
          </ul>
        </Section>

        <Section title="2. How We Use Information">
          <ul className="list-disc pl-6 space-y-1">
            <li>Authenticate users</li>
            <li>Process voice commands</li>
            <li>Enforce usage limits</li>
            <li>Manage subscriptions</li>
            <li>Improve the App</li>
          </ul>
        </Section>

        <Section title="3. Third-Party Services">
          <p className="mb-3">
            We use third-party providers including Deepgram, RevenueCat,
            Supabase, and Apple StoreKit to operate the App.
          </p>
          <p>
            These providers process only the data necessary to perform their
            services. Payment data is handled exclusively by Apple.
          </p>
        </Section>

        <Section title="4. Data Retention">
          <ul className="list-disc pl-6 space-y-1">
            <li>Account data retained while active</li>
            <li>Audio not permanently stored</li>
            <li>Video stored temporarily for processing</li>
          </ul>
        </Section>

        <Section title="5. Account Deletion">
          <p>
            You may request deletion of your account at any time by contacting{" "}
            <span className="text-white">team@saycut.app</span>.
          </p>
        </Section>

        <Section title="6. Data Security">
          <p>
            We use encrypted transmission (TLS/SSL) and secure infrastructure.
            No system is completely secure.
          </p>
        </Section>

        <Section title="7. Children’s Privacy">
          <p>
            The App is not intended for children under 13.
          </p>
        </Section>

        <Section title="8. Changes">
          <p>
            We may update this policy from time to time. Continued use of the
            App constitutes acceptance of changes.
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

/* Small reusable components */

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

function SubTitle({ children }) {
  return (
    <h3 className="text-white font-medium mt-6 mb-2">
      {children}
    </h3>
  );
}



function List({ children }) {
  return (
    <ul className="list-disc ml-6 space-y-2">
      {children}
    </ul>
  );
}
