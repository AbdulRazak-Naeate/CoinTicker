import React from "react";

const TermsAndConditions = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 ">
      <h1 className="text-3xl font-bold mb-4">Terms and Conditions</h1>
      <p className="mb-4">Last updated: July 02, 2025</p>
      <p className="mb-6">
        Please read these terms and conditions carefully before using Our Service.
      </p>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Interpretation and Definitions</h2>
        <h3 className="text-xl font-medium mt-4">Interpretation</h3>
        <p>
          The words with initial capital letters have meanings defined under the following conditions. These definitions apply whether in singular or plural.
        </p>

        <h3 className="text-xl font-medium mt-4">Definitions</h3>
        <ul className="list-disc list-inside space-y-2 mt-2">
          <li><strong>Affiliate</strong> means an entity under common control with the Company.</li>
          <li><strong>Country</strong> refers to Ghana.</li>
          <li><strong>Company</strong> refers to Cointickerapi, Tamale, Ghana.</li>
          <li><strong>Device</strong> means any device like a computer or mobile that can access the Service.</li>
          <li><strong>Service</strong> refers to the Website.</li>
          <li><strong>Terms</strong> refer to this entire agreement.</li>
          <li><strong>Website</strong> refers to Cointickerapi at <a href="https://cointickerapi.com" target="_blank" rel="noopener noreferrer">cointickerapi.com</a>.</li>
          <li><strong>You</strong> means the user of the Service.</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">User Accounts</h2>
        <p>
          To access certain features of our Service, including making purchases or subscribing, you may need to create an account. You are responsible for safeguarding your password and for any activities under your account.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Purchases and Subscriptions</h2>
        <p>
          Our Service allows you to buy {/* products, items, and other goods. We may also offer */} paid subscription plans that provide access to premium features. You agree to provide accurate billing information and to pay all applicable fees.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Acknowledgment</h2>
        <p>
          By accessing or using the Service, you agree to be bound by these Terms. You must be at least 18 years old. Your use of the Service is also governed by our Privacy Policy.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Intellectual Property</h2>
        <p>
          The Service and its content, including logos, trademarks, and all proprietary materials, are the exclusive property of the Company and its licensors. You may not use, reproduce, or distribute any part without express permission.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Feedback and Suggestions</h2>
        <p>
          If you provide feedback, comments, or suggestions, you grant us a worldwide, perpetual, irrevocable, royalty-free license to use, modify, and incorporate that feedback into our products and services without compensation or attribution.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Links to Other Websites</h2>
        <p>
          We may link to third-party websites. We are not responsible for their content or privacy practices. Please review their terms before interacting with them.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Termination</h2>
        <p>
          We may suspend or terminate your access immediately if you breach these Terms. Upon termination, your right to use the Service ceases immediately.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Limitation of Liability</h2>
        <p>
          Our liability is limited to the amount paid by you through the Service or USD 100. We are not liable for indirect or consequential damages to the extent allowed by law.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">&quot;AS IS&quot; and &quot;AS AVAILABLE&quot; Disclaimer</h2>
        <p>
          The Service is provided “as is” without warranties. We do not guarantee it will meet your expectations, function uninterrupted, or be error-free.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Governing Law</h2>
        <p>
          These Terms are governed by the laws of Ghana, excluding conflict of law principles.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Dispute Resolution</h2>
        <p>
          If you have a dispute with us, please contact us first to resolve it informally.
        </p>
      </section>

   {/*    <section className="mb-8">
        <h2 className="text-2xl font-semibold">For EU Users</h2>
        <p>
          If you reside in the EU, you will benefit from the protection of local consumer laws.
        </p>
      </section> */}

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">US Legal Compliance</h2>
        <p>
          You confirm you are not located in a US-embargoed country or listed on any US government denied-party list.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Severability and Waiver</h2>
        <p>
          If any provision is found unenforceable, the remainder will still apply. Our failure to enforce a provision is not a waiver of our right to do so later.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Changes to Terms</h2>
        <p>
          We may change these Terms at any time. Material changes will be notified 30 days in advance. Continued use after changes means you accept the new Terms.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Contact Us</h2>
        <ul className="list-disc list-inside mt-2 space-y-1">
          <li>Email: support@cointickerapi.com</li>
          <li>Website: <a href="https://cointickerapi.com" target="_blank" rel="noopener noreferrer">cointickerapi.com</a></li>
         {/*  <li>Phone: 34437055540</li> */}
          <li>Address: Nsun, Tamale, Ghana</li>
        </ul>
      </section>
    </div>
  );
};

export default TermsAndConditions;
