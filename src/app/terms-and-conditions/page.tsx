
"use client";

import { useEffect, useState } from "react";

export default function TermsAndConditionsPage() {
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
            Terms & Conditions
          </h1>
          <div className="prose prose-lg text-muted-foreground max-w-none">
            <p>
              Please read these terms and conditions carefully before using Our
              Service.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">1. Terms</h2>
            <p>
              By accessing the website at our URL, you are agreeing to be bound
              by these terms of service, all applicable laws and regulations,
              and agree that you are responsible for compliance with any
              applicable local laws. If you do not agree with any of these
              terms, you are prohibited from using or accessing this site. The
              materials contained in this website are protected by applicable
              copyright and trademark law.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">2. Use License</h2>
            <p>
              Permission is granted to temporarily download one copy of the
              materials (information or software) on GREEN ENARGY
              INFRASTRUCTURE's website for personal, non-commercial transitory
              viewing only. This is the grant of a license, not a transfer of
              title, and under this license you may not:
            </p>
            <ol className="list-decimal pl-6">
              <li>modify or copy the materials;</li>
              <li>
                use the materials for any commercial purpose, or for any public
                display (commercial or non-commercial);
              </li>
              <li>
                attempt to decompile or reverse engineer any software contained
                on GREEN ENARGY INFRASTRUCTURE's website;
              </li>
              <li>
                remove any copyright or other proprietary notations from the
                materials; or
              </li>
              <li>
                transfer the materials to another person or "mirror" the
                materials on any other server.
              </li>
            </ol>
            <p>
              This license shall automatically terminate if you violate any of
              these restrictions and may be terminated by GREEN ENARGY
              INFRASTRUCTURE at any time.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">3. Disclaimer</h2>
            <p>
              The materials on GREEN ENARGY INFRASTRUCTURE's website are
              provided on an 'as is' basis. GREEN ENARGY INFRASTRUCTURE makes
              no warranties, expressed or implied, and hereby disclaims and
              negates all other warranties including, without limitation,
              implied warranties or conditions of merchantability, fitness for a
              particular purpose, or non-infringement of intellectual property
              or other violation of rights.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">4. Limitations</h2>
            <p>
              In no event shall GREEN ENARGY INFRASTRUCTURE or its suppliers be
              liable for any damages (including, without limitation, damages
              for loss of data or profit, or due to business interruption)
              arising out of the use or inability to use the materials on GREEN
              ENARGY INFRASTRUCTURE's website, even if GREEN ENARGY
              INFRASTRUCTURE or a GREEN ENARGY INFRASTRUCTURE authorized
              representative has been notified orally or in writing of the
              possibility of such damage.
            </p>

            <h2 className="text-2xl font-bold mt-8 mb-4">5. Governing Law</h2>
            <p>
              These terms and conditions are governed by and construed in
              accordance with the laws of Gujarat, India and you irrevocably
              submit to the exclusive jurisdiction of the courts in that State
              or location.
            </p>
            {date && <p className="mt-8">This policy is effective as of {date}.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
