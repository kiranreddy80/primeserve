import React from "react";

export default function PrivacyPolicy() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-3xl font-bold text-slate-900 mb-6">
          Privacy Policy
        </h2>

        <p className="text-gray-600 text-sm mb-10">
          This Privacy Policy explains how PrimeServ collects, uses, and protects
          your personal information when you use our services.
        </p>

        {/* Content */}
        <div className="space-y-6 text-sm text-gray-700 leading-relaxed">

          <div>
            <h3 className="font-semibold text-slate-900 mb-1">
              1. Information We Collect
            </h3>
            <p>
              We may collect personal details such as your name, phone number,
              address, email, and service preferences when you use PrimeServ.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-1">
              2. How We Use Your Information
            </h3>
            <p>
              Your information is used to process bookings, provide services,
              improve user experience, and communicate important updates.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-1">
              3. Data Sharing
            </h3>
            <p>
              We only share necessary information with service professionals to
              fulfill your booking. We do not sell your personal data.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-1">
              4. Data Security
            </h3>
            <p>
              We implement reasonable security measures to protect your data
              against unauthorized access, alteration, or disclosure.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-1">
              5. Cookies
            </h3>
            <p>
              PrimeServ may use cookies to enhance site functionality and improve
              your browsing experience.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-1">
              6. User Rights
            </h3>
            <p>
              You have the right to access, update, or request deletion of your
              personal data by contacting PrimeServ support.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-1">
              7. Policy Updates
            </h3>
            <p>
              This Privacy Policy may be updated from time to time. Continued use
              of the platform indicates acceptance of the updated policy.
            </p>
          </div>

        </div>

        {/* Footer note */}
        <p className="mt-12 text-xs text-gray-500">
          Last updated: {new Date().toLocaleDateString()}
        </p>

      </div>
    </section>
  );
}
