import React from 'react';
import { ShieldCheck, ArrowLeft, Mail, Globe, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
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
            <Link to="/terms" className="hover:text-[#1C201C] transition-colors">
              Terms &amp; Conditions
            </Link>
            <span className="text-[#DDD8CE]">|</span>
            <Link to="/refund-policy" className="hover:text-[#1C201C] transition-colors">
              Cancellation &amp; Refund Policy
            </Link>
          </div>
        </div>

        <div className="bg-white border border-[#DDD8CE] p-8 sm:p-12 rounded-sm shadow-xs">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#B49A70] mb-3">
            <ShieldCheck size={16} />
            <span>Pluto Plot &ndash; Property Services</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl text-[#1C201C] font-normal mb-3">
            Privacy Policy
          </h1>
          <p className="text-xs text-[#77766E] mb-8 font-mono">
            Effective Date: 11 November 2026 &bull; Pluto Plot &ndash; Property Services
          </p>

          <div className="space-y-8 text-xs sm:text-sm text-[#555] font-light leading-relaxed">
            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                1. Introduction
              </h2>
              <p className="mb-2">Welcome to Pluto Plot.</p>
              <p className="mb-2">
                Pluto Plot respects your privacy and is committed to protecting your personal information, property details and documents.
              </p>
              <p>
                This Privacy Policy explains how we collect, use, store and protect your information when you visit our website, register an account or use our services.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                2. Information We Collect
              </h2>
              <p className="mb-4">We may collect the following information:</p>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-[#1C201C] mb-1.5">A. Personal Information</h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Full Name</li>
                    <li>Mobile Number</li>
                    <li>Email Address</li>
                    <li>Residential Address</li>
                    <li>User Account Details</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-[#1C201C] mb-1.5">B. Property Information</h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Plot Size and Location</li>
                    <li>Property Ownership Details</li>
                    <li>Sale Deed</li>
                    <li>Mutation Documents</li>
                    <li>Property Photographs</li>
                    <li>Property Registration Details</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-[#1C201C] mb-1.5">C. Location Information</h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Location details when you allow location access.</li>
                    <li>Property location for listing and verification purposes.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-semibold text-[#1C201C] mb-1.5">D. Technical Information</h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>IP Address</li>
                    <li>Browser Information</li>
                    <li>Device Information</li>
                    <li>Website Usage Data</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                3. How We Use Your Information
              </h2>
              <p className="mb-2">We use collected information for:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Property buying and selling services.</li>
                <li>Rental property listings.</li>
                <li>Property verification assistance.</li>
                <li>Digital Property Passbook creation.</li>
                <li>QR Code-based document access.</li>
                <li>2D and 3D architectural design services.</li>
                <li>Customer support.</li>
                <li>Fraud prevention and security.</li>
                <li>Improving our services.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                4. Property Documents &amp; QR Code Security
              </h2>
              <p className="mb-2">
                Pluto Plot may provide digital storage and QR Code-based access to property-related documents.
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Customer documents will be handled securely.</li>
                <li>
                  Documents will only be shared with authorised persons or with the customer&apos;s permission, except where disclosure is legally required.
                </li>
                <li>QR Codes may provide access to selected property information.</li>
                <li>Customers should not publicly share confidential document access links.</li>
                <li>Pluto Plot will take reasonable steps to prevent unauthorised access.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                5. Sharing of Information
              </h2>
              <p className="mb-2">We do not sell customers&apos; personal information to third parties.</p>
              <p className="mb-2">Information may be shared when necessary with:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Authorised property brokers.</li>
                <li>Property owners and buyers, with appropriate permission.</li>
                <li>Legal consultants and verification agencies.</li>
                <li>Website hosting and technology service providers.</li>
                <li>Government authorities when legally required.</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                6. Property Verification Disclaimer
              </h2>
              <p className="mb-2">
                Pluto Plot may assist customers with property document checking and verification services.
              </p>
              <p className="mb-2">However:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Verification is subject to the availability and authenticity of documents and records.</li>
                <li>Pluto Plot does not guarantee that every property is free from legal disputes.</li>
                <li>
                  Final legal decisions and ownership confirmation should be obtained from qualified legal professionals and competent authorities.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                7. Data Security
              </h2>
              <p className="mb-2">
                We take reasonable technical and organisational measures to protect customer information against:
              </p>
              <ul className="list-disc pl-5 space-y-1 mb-2">
                <li>Unauthorised access.</li>
                <li>Data theft.</li>
                <li>Accidental disclosure.</li>
                <li>Loss or misuse of information.</li>
              </ul>
              <p>However, no online platform can guarantee 100% security.</p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                8. Cookies Policy
              </h2>
              <p className="mb-2">Our website may use cookies to:</p>
              <ul className="list-disc pl-5 space-y-1 mb-2">
                <li>Improve website performance.</li>
                <li>Remember user preferences.</li>
                <li>Analyse website traffic.</li>
                <li>Improve the customer experience.</li>
              </ul>
              <p>Users can manage cookies through their browser settings.</p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                9. User Rights
              </h2>
              <p className="mb-2">Users may request:</p>
              <ul className="list-disc pl-5 space-y-1 mb-2">
                <li>Access to their personal information.</li>
                <li>Correction of incorrect information.</li>
                <li>Deletion of eligible personal information.</li>
                <li>Withdrawal of consent.</li>
                <li>Closure of their account.</li>
                <li>Information about how their data is being used.</li>
              </ul>
              <p>Requests can be submitted through our official contact details.</p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                10. Third-Party Services
              </h2>
              <p className="mb-2">Our website may use third-party services such as:</p>
              <ul className="list-disc pl-5 space-y-1 mb-2">
                <li>Google Maps.</li>
                <li>Website Hosting Providers.</li>
                <li>Payment Gateways.</li>
                <li>Analytics Services.</li>
                <li>Communication Services.</li>
              </ul>
              <p>These services may process information according to their respective privacy policies.</p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                11. Children&apos;s Privacy
              </h2>
              <p>
                Our services are not intended for children below 18 years of age. We do not knowingly collect children&apos;s personal information without legally required consent.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                12. Changes to Privacy Policy
              </h2>
              <p className="mb-2">
                Pluto Plot reserves the right to update this Privacy Policy whenever necessary.
              </p>
              <p>Any significant changes will be published on our website.</p>
            </section>

            <section className="pt-4 border-t border-[#EAE6DE]">
              <h2 className="font-serif text-xl text-[#1C201C] font-normal mb-3">
                13. Contact Information
              </h2>
              <p className="mb-4">
                For privacy-related questions, complaints or requests, please contact us.
              </p>
              <div className="bg-[#F8F6F2] border border-[#E5E0D8] rounded-sm p-5 space-y-2 text-[#1C201C]">
                <p>
                  <span className="font-semibold">Company Name:</span> Pluto Plot
                </p>
                <p>
                  <span className="font-semibold">Business Type:</span> Property Services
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
                  <MapPin size={14} className="text-[#B49A70] shrink-0" />
                  <span>
                    <span className="font-semibold">Location:</span> Uttar Pradesh, India
                  </span>
                </p>
                <p className="pt-2 font-serif italic text-[#8E7448]">
                  Your Property. Your Trust. Our Responsibility.
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
