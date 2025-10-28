import { Separator } from "@radix-ui/react-separator";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Globe, Mail, MapPin } from "lucide-react";

export default function PrivacyPolicy() {
  return (
     <div className="container mx-auto max-w-3xl py-10 px-4">
      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-3xl font-bold text-primary">
            Privacy Policy — CoinTicker API
          </CardTitle>
          <p className="text-sm text-muted-foreground">
            Effective Date: October 10, 2025
          </p>
        </CardHeader>

        <CardContent className="space-y-8">
          <section>
            <p>
              CoinTicker (“we,” “our,” “us”) is committed to protecting your
              privacy. This Privacy Policy explains how we collect, use, and
              protect information when you use the CoinTicker API, website, or
              related services (“Services”).
            </p>
          </section>

          <Separator />

          <section>
            <h2 className="text-xl font-semibold mb-2">1. Information We Collect</h2>
            <ul className="list-disc ml-6 space-y-1">
              <li>
                <strong>Usage Data:</strong> We may collect non-personal data such
                as API request logs, timestamps, IP addresses, and performance
                metrics to monitor system stability and prevent abuse.
              </li>
              <li>
                <strong>Account Data:</strong> If you register for API access, we may
                store your name, email address, and authentication tokens.
              </li>
              <li>
                <strong>No Sensitive Data:</strong> We do not collect or store payment
                card details, personal identifiers, or financial information from
                end users.
              </li>
            </ul>
          </section>

          <Separator />

          <section>
            <h2 className="text-xl font-semibold mb-2">2. How We Use Information</h2>
            <ul className="list-disc ml-6 space-y-1">
              <li>To provide, maintain, and improve our API and related services.</li>
              <li>To monitor performance, detect abuse, and enhance reliability.</li>
              <li>To communicate important updates, new features, or technical issues.</li>
            </ul>
          </section>

          <Separator />

          <section>
            <h2 className="text-xl font-semibold mb-2">3. Data Retention</h2>
            <p>
              We retain API logs and account data only as long as necessary for
              operational, security, or legal reasons.
            </p>
          </section>

          <Separator />

          <section>
            <h2 className="text-xl font-semibold mb-2">4. Data Security</h2>
            <p>
              We use encryption, access control, and other technical measures to
              protect your information against unauthorized access, alteration, or
              disclosure.
            </p>
          </section>

          <Separator />

          <section>
            <h2 className="text-xl font-semibold mb-2">5. Third-Party Services</h2>
            <p>
              CoinTicker may integrate with third-party cryptocurrency exchanges or
              data providers. These services operate under their own privacy
              policies, which we do not control.
            </p>
          </section>

          <Separator />

          <section>
            <h2 className="text-xl font-semibold mb-2">6. Your Rights</h2>
            <p>
              You may request to review, update, or delete your account information
              by contacting us at{" "}
              <a
                href="mailto:support@cointickerapi.com"
                className="text-primary hover:underline"
              >
                support@cointickerapi.com
              </a>
              .
            </p>
          </section>

          <Separator />

          <section>
            <h2 className="text-xl font-semibold mb-2">7. Updates to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Continued use of
              our Services after updates constitutes acceptance of the revised terms.
            </p>
          </section>

          <Separator />

          <section>
            <h2 className="text-xl font-semibold mb-2">8. Contact</h2>
            <p>If you have any questions about this Privacy Policy, you can contact us:</p>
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
}
