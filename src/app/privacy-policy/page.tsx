
"use client";

import { useEffect, useState } from "react";

export default function PrivacyPolicyPage() {
  const [date, setDate] = useState("");

  useEffect(() => {
    // This ensures the date is only set on the client, after hydration
    setDate(new Date().toLocaleDateString());
  }, []);

  return (
    <div className="bg-background">
      <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-extrabold text-foreground sm:text-5xl md:text-6xl mb-8">
            Privacy Policy
          </h1>
          <div className="prose prose-lg text-muted-foreground max-w-none">
            <p>
              Your privacy is important to us. It is GREEN ENARGY
              INFRASTRUCTURE's policy to respect your privacy regarding any
              information we may collect from you across our website.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Information We Collect</h2>
            <p>
              We only ask for personal information when we truly need it to
              provide a service to you. We collect it by fair and lawful means,
              with your knowledge and consent. We also let you know why we’re
              collecting it and how it will be used.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">How We Use Your Information</h2>
            <p>
              We only retain collected information for as long as necessary to
              provide you with your requested service. What data we store, we’ll
              protect within commercially acceptable means to prevent loss and
              theft, as well as unauthorized access, disclosure, copying, use or
              modification.
            </p>
            <p>
              We don’t share any personally identifying information publicly or
              with third-parties, except when required to by law.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Cookies</h2>
            <p>
              Our website may use cookies to enhance your experience. A cookie
              is a small file which asks permission to be placed on your
              computer's hard drive. Once you agree, the file is added and the
              cookie helps analyse web traffic or lets you know when you visit a
              particular site.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Links to Other Sites</h2>
            <p>
              Our website may link to external sites that are not operated by
              us. Please be aware that we have no control over the content and
              practices of these sites, and cannot accept responsibility or
              liability for their respective privacy policies.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Your Consent</h2>
            <p>
              By using our site, you consent to our website's privacy policy.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Changes to Our Privacy Policy</h2>
            <p>
              If we decide to change our privacy policy, we will post those
              changes on this page.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">Contact Us</h2>
            <p>
              If you have any questions about our Privacy Policy, please contact
              us.
            </p>
            {date && <p className="mt-8">This policy is effective as of {date}.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
