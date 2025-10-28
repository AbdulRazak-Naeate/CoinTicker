import React from "react";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Mail, Globe, MapPin } from "lucide-react";
const TermsAndConditions = () => {
  return (
    <div className="container mx-auto max-w-3xl py-10 px-4">
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary">
            Terms of Service — CoinTicker API
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Effective Date: October 10, 2025
          </p>
        </CardHeader>

        <CardContent className="space-y-8">
          <section>
            <p>
              Welcome to CoinTicker! By accessing or using the CoinTicker API or any
              related service (“Services”), you agree to the following Terms of
              Service.
            </p>
          </section>

          <Separator />

          <section>
            <h2 className="text-xl font-semibold mb-2">1. Use of Service</h2>
            <p>
              You may use the CoinTicker API for lawful purposes only. You agree not
              to abuse, overload, or interfere with our systems or use our data in
              violation of applicable laws.
            </p>
          </section>

          <Separator />

          <section>
            <h2 className="text-xl font-semibold mb-2">2. API Access</h2>
            <ul className="list-disc ml-6 space-y-1">
              <li>API keys are required for access and must be kept secure.</li>
              <li>You are responsible for all activity associated with your API credentials.</li>
              <li>
                We reserve the right to suspend or terminate access if misuse or
                abuse is detected.
              </li>
            </ul>
          </section>

          <Separator />

          <section>
            <h2 className="text-xl font-semibold mb-2">3. Data Accuracy</h2>
            <p>
              CoinTicker strives to provide accurate and timely data, but we do not
              guarantee completeness, accuracy, or uninterrupted availability. You
              acknowledge that cryptocurrency prices are volatile and may vary
              between exchanges.
            </p>
          </section>

          <Separator />

          <section>
            <h2 className="text-xl font-semibold mb-2">4. Intellectual Property</h2>
            <p>
              All software, branding, documentation, and API data formatting remain
              the intellectual property of CoinTicker. You may not copy, modify, or
              redistribute them without permission.
            </p>
          </section>

          <Separator />

          <section>
            <h2 className="text-xl font-semibold mb-2">5. Limitation of Liability</h2>
            <p>
              CoinTicker is provided “as is.” We are not liable for any direct,
              indirect, or consequential damages arising from your use or inability
              to use our Services.
            </p>
          </section>

          <Separator />

          <section>
            <h2 className="text-xl font-semibold mb-2">6. Changes to Terms</h2>
            <p>
              We may update these Terms at any time. Continued use of our Services
              after changes indicates acceptance of the updated Terms.
            </p>
          </section>

          <Separator />

          <section>
            <h2 className="text-xl font-semibold mb-2">7. Contact</h2>
            <p>If you have any questions about this Terms of Service, you can contact us:</p>
            <ul className="mt-3 space-y-2">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                <a
                  href="mailto:support@cointickerapi.com"
                  className="hover:underline"
                >
                  support@cointickerapi.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-primary" />
                <a
                  href="https://cointickerapi.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  cointickerapi.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Nsung Naa St, Tamale, Northern Ghana</span>
              </li>
            </ul>
          </section>
        </CardContent>
      </Card>
    </div>
  );
};

export default TermsAndConditions;
