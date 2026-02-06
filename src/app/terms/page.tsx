export default function TermsPage() {
    return (
        <div className="container mx-auto px-4 py-12 md:py-24">
            <div className="mx-auto max-w-3xl">
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl mb-8 text-foreground">
                    Terms of Service
                </h1>

                <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
                    <p className="text-muted-foreground italic">
                        Last updated: {new Date().toLocaleDateString()}
                    </p>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-foreground">1. Agreement to Terms</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            By accessing our website and using our AI services, you agree to be bound by these Terms of Service. If you do not agree to these terms, including the mandatory arbitration provision and class action waiver in section 12, you may not access or use these services.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-foreground">2. Use of AI Advisory Services</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Our AI Food Advisor is an informational tool powered by artificial intelligence. While we strive for accuracy:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-4">
                            <li>The advice generated is **not a substitute for professional veterinary advice**.</li>
                            <li>You should always consult with a qualified veterinarian regarding your pet's specific health needs.</li>
                            <li>We are not liable for any actions taken based on the AI-generated recommendations.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-foreground">3. User Accounts</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            When you create an account with us, you must provide us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-foreground">4. Purchases and Payments</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We reserve the right to refuse any order you place with us. We may, in our sole discretion, limit or cancel quantities purchased per person, per household or per order. Prices for our products are subject to change without notice.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-foreground">5. Intellectual Property</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            The Service and its original content, features and functionality are and will remain the exclusive property of Pawfect Choice and its licensors. The Service is protected by copyright, trademark, and other laws.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-foreground">6. Limitation of Liability</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            In no event shall Pawfect Choice, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-foreground">7. Changes</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            We reserve the right, at our sole discretion, to modify or replace these Terms at any time. By continuing to access or use our Service after those revisions become effective, you agree to be bound by the revised terms.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-xl font-semibold mb-4 text-foreground">8. Contact Us</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            If you have any questions about these Terms, please contact us at legal@pawfectchoice.com.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
}
