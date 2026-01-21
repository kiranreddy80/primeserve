import React from "react";

export default function TermsConditions() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">

        {/* Heading */}
        <h2 className="text-3xl font-bold text-slate-900 mb-6">
          Terms & Conditions
        </h2>

        <p className="text-gray-600 text-sm mb-10">
          By using PrimeServ, you agree to the following terms and conditions.
          Please read them carefully.
        </p>

        {/* Content */}
        <div className="space-y-6 text-sm text-gray-700 leading-relaxed">

          <div>
            <h3 className="font-semibold text-slate-900 mb-1">
              1. Service Availability
            </h3>
            <p>
              Services are subject to availability based on your selected
              location, service category, and preferred time slot.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-1">
              2. Pricing & Payments
            </h3>
            <p>
              Prices displayed on the platform are indicative. Final pricing may
              vary depending on service requirements identified at the time of
              service.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-1">
              3. Cancellations & Rescheduling
            </h3>
            <p>
              Users may cancel or reschedule bookings as per the cancellation
              policy shown during booking.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-1">
              4. Service Quality
            </h3>
            <p>
              PrimeServ works with verified professionals, however service
              quality may depend on on-site conditions and customer cooperation.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-1">
              5. User Responsibilities
            </h3>
            <p>
              Users must provide accurate contact details, address, and service
              information to ensure smooth service delivery.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-1">
              6. Refund Policy
            </h3>
            <p>
              Refunds, if applicable, will be processed according to the refund
              policy shared at the time of booking.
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
