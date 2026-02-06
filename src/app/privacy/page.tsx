export default function PrivacyPage() {
    return (
        <div className="container mx-auto px-4 py-12 md:py-24">
            <div className="mx-auto max-w-3xl">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-8">
                    Privacy Policy
                </h1>

                <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
                    <p className="text-muted-foreground italic">
                        Last updated: {new Date().toLocaleDateString()}
                    </p>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-foreground">1. Information We Collect</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            When you use our AI Food Advisor, we collect information about your pet (type, age, weight, activity level) to generate tailored recommendations. We do not store this data permanently; it is used solely for the purpose of generating the immediate response.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-foreground">2. How We Use Your Information</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We use the data you provide to:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-4">
                            <li>Process your orders and manage your account.</li>
                            <li>Generate AI-powered nutritional advice via the Google Gemini API.</li>
                            <li>Improve our website functionality and user experience.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-foreground">3. Data Security</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We implement appropriate technical and organizational measures to protect your personal data. However, please note that no method of transmission over the Internet is 100% secure.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-foreground">4. Third-Party Services</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We use third-party services like Google Gemini for our AI features. When you use the Advisor, your prompt data is sent to Google's servers for processing. Please refer to Google's Privacy Policy for more information on how they handle data.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-foreground">5. Contact Us</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            If you have any questions about this Privacy Policy, please contact us at privacy@pawfectchoice.com.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
