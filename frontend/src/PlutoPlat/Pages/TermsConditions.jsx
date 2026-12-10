import React from 'react';
import { FileText, ArrowLeft, Mail, Globe, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const TermsConditions = () => {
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
            <Link to="/refund-policy" className="hover:text-[#1C201C] transition-colors">
              Cancellation &amp; Refund Policy
            </Link>
          </div>
        </div>

        <div className="bg-white border border-[#DDD8CE] p-8 sm:p-12 rounded-sm shadow-xs">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#B49A70] mb-3">
            <FileText size={16} />
            <span>PLUTO PLOT</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl text-[#1C201C] font-normal mb-3">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs text-[#77766E] mb-6 font-mono">
            Last Updated: 10 November 2026 &bull; Pluto Plot
          </p>

          <p className="text-xs sm:text-sm text-[#555] font-light leading-relaxed mb-8 pb-6 border-b border-[#EAE6DE]">
            Welcome to Pluto Plot. By accessing our website, registering an account, listing a property or using our services, you agree to the following Terms &amp; Conditions.
          </p>

          <div className="space-y-8 text-xs sm:text-sm text-[#555] font-light leading-relaxed">
            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                1. About Pluto Plot
              </h2>
              <p>
                Pluto Plot provides property-related services, including property listings, buying and selling assistance, rental services, property document management, property verification assistance and architectural designing services.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                2. User Registration
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Users must provide accurate personal information.</li>
                <li>Users must provide a valid mobile number and email address.</li>
                <li>Users are responsible for maintaining their account security.</li>
                <li>Providing false information may result in account suspension.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                3. Property Listing Policy
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Property owners must provide correct property information.</li>
                <li>Users must have legal authority to list the property.</li>
                <li>Fake, misleading or duplicate listings are prohibited.</li>
                <li>Pluto Plot reserves the right to remove suspicious listings.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                4. Property Verification
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Document verification will be performed according to the selected service.</li>
                <li>Verification is based on the documents and information available at the time of checking.</li>
                <li>Verification does not guarantee clear ownership, undisputed title or future legal validity.</li>
                <li>Customers should obtain independent legal advice before purchasing any property.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                5. Buying &amp; Selling Property
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Pluto Plot may assist buyers and sellers in connecting and completing property transactions.</li>
                <li>Final agreements and payments are between the concerned parties unless otherwise agreed in writing.</li>
                <li>Customers must independently verify property ownership, approvals and legal documents.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                6. Rental Services
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Property owners must provide accurate rental information.</li>
                <li>Tenants and owners are responsible for mutually agreeing on rent, security deposit and other conditions.</li>
                <li>Rental agreements must be executed between the concerned parties.</li>
                <li>Brokerage charges, if applicable, will be communicated before the service.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                7. Brokerage &amp; Service Charges
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Applicable brokerage and service charges will be communicated before confirmation.</li>
                <li>Charges may differ depending on the type of property and service.</li>
                <li>No undisclosed charges will be collected.</li>
                <li>Applicable taxes will be charged as per law.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                8. 2D &amp; 3D Designing Services
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Free and discounted design services are subject to the specific offer conditions.</li>
                <li>Additional rooms, revisions or customized work may involve additional charges.</li>
                <li>3D designs and visualizations are illustrative.</li>
                <li>Construction must be carried out using appropriate technical drawings and approvals from qualified professionals.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                9. Digital Property Passbook
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Digital Passbooks are provided for organizing property information and documents.</li>
                <li>QR codes provide access to associated digital information.</li>
                <li>Digital records are not a replacement for original registered documents.</li>
                <li>Customers are responsible for providing authentic documents.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                10. Document Management
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>Customers must upload genuine and authorized documents.</li>
                <li>Pluto Plot will take reasonable steps to protect uploaded documents.</li>
                <li>
                  Document storage and access will be governed by our{' '}
                  <Link to="/privacy" className="text-[#1C201C] underline hover:text-[#B49A70]">
                    Privacy Policy
                  </Link>
                  .
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                11. Payments &amp; Refunds
              </h2>
              <ul className="list-disc pl-5 space-y-1">
                <li>All applicable charges will be communicated before payment.</li>
                <li>
                  Refund eligibility will depend on the service and{' '}
                  <Link to="/refund-policy" className="text-[#1C201C] underline hover:text-[#B49A70]">
                    cancellation policy
                  </Link>
                  .
                </li>
                <li>Completed services may not be eligible for a full refund.</li>
                <li>Refund requests will be reviewed according to the applicable service terms.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                12. Limitation of Liability
              </h2>
              <p className="mb-2">Pluto Plot will take reasonable care while providing its services.</p>
              <p className="mb-2">However, the company does not guarantee:</p>
              <ul className="list-disc pl-5 space-y-1 mb-2">
                <li>Successful completion of every property transaction.</li>
                <li>Accuracy of information independently supplied by third parties.</li>
                <li>Future property prices or investment returns.</li>
                <li>Absence of disputes or claims relating to listed properties.</li>
              </ul>
              <p>Nothing in these terms excludes liability that cannot legally be excluded.</p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                13. User Misconduct
              </h2>
              <p className="mb-2">Users must not:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Upload fake documents.</li>
                <li>Publish misleading property advertisements.</li>
                <li>Misuse another person&apos;s personal information.</li>
                <li>Engage in fraudulent transactions.</li>
                <li>Use the platform for illegal activities.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                14. Account Suspension
              </h2>
              <p>
                Pluto Plot reserves the right to suspend or terminate accounts involved in fraudulent, misleading or unlawful activities, subject to applicable law.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                15. Privacy &amp; Data Protection
              </h2>
              <p>
                Personal information and property documents will be handled according to our{' '}
                <Link to="/privacy" className="text-[#1C201C] underline hover:text-[#B49A70]">
                  Privacy Policy
                </Link>{' '}
                and applicable data protection laws.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                16. Changes to Terms
              </h2>
              <p>
                Pluto Plot reserves the right to update these Terms &amp; Conditions when necessary. Updated terms will be published on our website.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                17. Governing Law
              </h2>
              <p>
                These Terms &amp; Conditions shall be governed by the applicable laws of India. Courts having appropriate jurisdiction in Uttar Pradesh shall have jurisdiction, subject to applicable law.
              </p>
            </section>

            <section className="pt-4 border-t border-[#EAE6DE]">
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                18. Contact Us
              </h2>
              <p className="mb-4">For questions, complaints or service-related assistance:</p>
              <div className="bg-[#F8F6F2] border border-[#E5E0D8] rounded-sm p-5 space-y-2 text-[#1C201C]">
                <p>
                  <span className="font-semibold">Company:</span> Pluto Plot
                </p>
                <p className="flex items-center gap-2">
                  <Globe size={14} className="text-[#B49A70] shrink-0" />
                  <span>
                    <span className="font-semibold">Website:</span>{' '}
                    <a
                      href="https://www.plutoplot.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-[#B49A70]"
                    >
                      www.plutoplot.in
                    </a>
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail size={14} className="text-[#B49A70] shrink-0" />
                  <span>
                    <span className="font-semibold">Email:</span>{' '}
                    <a href="mailto:info@plutoplot.in" className="underline hover:text-[#B49A70]">
                      info@plutoplot.in
                    </a>
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin size={14} className="text-[#B49A70] shrink-0" />
                  <span>
                    <span className="font-semibold">Address:</span> Civil Lines, Kanpur, Uttar Pradesh, India
                  </span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone size={14} className="text-[#B49A70] shrink-0" />
                  <span>
                    <span className="font-semibold">Phone:</span>{' '}
                    <a href="tel:+919956346155" className="underline hover:text-[#B49A70]">
                      +91 99563 46155
                    </a>
                  </span>
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsConditions;
