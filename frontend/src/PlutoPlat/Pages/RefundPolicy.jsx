import React from 'react';
import { RefreshCcw, ArrowLeft, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const RefundPolicy = () => {
  return (
    <div className="pt-28 pb-24 bg-[#F8F6F2] min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#6E6D66] hover:text-[#1C201C] transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Home</span>
          </Link>

          <div className="flex items-center gap-4 text-xs font-medium text-[#6E6D66]">
            <Link to="/privacy" className="hover:text-[#1C201C] transition-colors">
              Privacy Policy
            </Link>
            <span className="text-[#DDD8CE]">|</span>
            <Link to="/terms" className="hover:text-[#1C201C] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>

        <div className="bg-white border border-[#DDD8CE] p-8 sm:p-12 rounded-sm shadow-xs">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#B49A70] mb-3">
            <RefreshCcw size={16} />
            <span>PlutoPlot &ndash; Service Terms</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl text-[#1C201C] font-normal mb-3">
            Cancellation &amp; Refund Policy
          </h1>
          <p className="text-xs text-[#77766E] mb-6 font-mono">
            Effective Date: 02 December 2026
          </p>

          <p className="text-xs sm:text-sm text-[#555] font-light leading-relaxed mb-8 pb-6 border-b border-[#EAE6DE]">
            At PlutoPlot, we aim to provide reliable and transparent property-related services. This Cancellation &amp; Refund Policy explains the conditions under which customers can cancel services and request refunds.
          </p>

          <div className="space-y-8 text-xs sm:text-sm text-[#555] font-light leading-relaxed">
            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                1. Property Listing Services
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Customers can request cancellation of their property listing at any time.</li>
                <li>If a paid listing has not yet been published, the customer may request a full refund.</li>
                <li>Once a paid listing is published and the service has been delivered, listing charges are generally non-refundable.</li>
                <li>Free property listings can be removed without any cancellation charges.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                2. Property Buying &amp; Selling Services
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  Any booking amount, advance payment or token money paid directly to a property owner or seller will be governed by the separate written agreement between the buyer and seller.
                </li>
                <li>
                  PlutoPlot will not be responsible for refund disputes between buyers and sellers where PlutoPlot is not the recipient of the payment.
                </li>
                <li>
                  Any service fee collected directly by PlutoPlot will be refunded according to the applicable service agreement and refund conditions.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                3. Property Rental Services
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Rental customers may cancel their service request before the service is completed.</li>
                <li>If a customer has paid a service fee but the agreed service has not been provided, they may request a refund.</li>
                <li>
                  Any advance rent or security deposit paid directly to the property owner will be subject to the rental agreement between the tenant and property owner.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                4. Property Verification &amp; Documentation
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Customers can cancel a verification request before the verification work begins and receive a full refund.</li>
                <li>Once the verification process has started, refunds may be subject to deductions for work already completed and expenses incurred.</li>
                <li>Once the complete verification report or requested documents have been delivered, the service fee is generally non-refundable.</li>
                <li>If PlutoPlot fails to provide the agreed service, an appropriate refund may be provided.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                5. Cancellation by PlutoPlot
              </h2>
              <p className="mb-2">
                PlutoPlot reserves the right to cancel a service due to technical issues, incorrect information, operational difficulties or other valid reasons.
              </p>
              <p>
                In such cases, customers will be eligible for a refund of the amount paid for the undelivered service, as applicable.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                6. Refund Processing
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Customers must submit refund requests through our official email or customer support.</li>
                <li>Approved refunds will generally be processed within 7&ndash;10 business days.</li>
                <li>Refunds will be made through the original payment method wherever possible.</li>
                <li>Bank or payment gateway processing times may vary.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                7. Non-Refundable Charges
              </h2>
              <p className="mb-2">The following charges may be non-refundable, subject to applicable laws:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Completed property verification services.</li>
                <li>Completed documentation services.</li>
                <li>Published paid advertisements and listings.</li>
                <li>Third-party expenses already incurred with prior customer approval.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                8. How to Request a Cancellation or Refund
              </h2>
              <p className="mb-2">Customers can contact our support team with:</p>
              <ul className="list-disc pl-5 space-y-1 mb-4">
                <li>Customer Name</li>
                <li>Registered Mobile Number</li>
                <li>Transaction ID</li>
                <li>Service Details</li>
                <li>Reason for Cancellation</li>
              </ul>
              <div className="inline-flex items-center gap-2 bg-[#F8F6F2] border border-[#E5E0D8] px-4 py-2.5 rounded-sm text-[#1C201C]">
                <Mail size={14} className="text-[#B49A70]" />
                <span>
                  <span className="font-semibold">Email:</span>{' '}
                  <a href="mailto:support@plutoplot.in" className="underline hover:text-[#B49A70]">
                    support@plutoplot.in
                  </a>
                </span>
              </div>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                9. Policy Changes
              </h2>
              <p>
                PlutoPlot reserves the right to update or modify this policy when necessary. Any changes will be published on our official website.
              </p>
            </section>

            <section className="pt-4 border-t border-[#EAE6DE]">
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                10. Contact Us
              </h2>
              <p>
                For cancellation, refund or other service-related queries, please contact PlutoPlot through our official customer support channels.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;
