"use client";
import { useState } from "react";
import {
    FolderOpen,
    Settings2,
    Share2,
    Cookie,
    ShieldCheck,
    Scale,
    Link2,
    Baby,
    Mail,
    ChevronDown,
    Lock,
    Plane,
    Info,
    CheckCircle2,
    ArrowRight,
} from "lucide-react";

const sections = [
    {
        id: "information-collected",
        title: "Information We Collect",
        Icon: FolderOpen,
        accent: "blue",
        content: [
            {
                subtitle: "Personal Information",
                text: "We collect information you provide directly to us, such as when you create an account, make a booking, or contact our support team. This includes your full name, email address, phone number, date of birth, passport or government-issued ID details, billing address, and payment information.",
            },
            {
                subtitle: "Travel Preferences",
                text: "To personalize your experience, we collect information about your travel preferences, meal choices, seat preferences, frequent flyer numbers, hotel loyalty program memberships, and any special assistance requirements you may have.",
            },
            {
                subtitle: "Automatically Collected Data",
                text: "When you use our platform, we automatically collect technical data including your IP address, browser type and version, device identifiers, operating system, referring URLs, pages visited, time spent on pages, and clickstream data.",
            },
        ],
    },
    {
        id: "how-we-use",
        title: "How We Use Your Information",
        Icon: Settings2,
        accent: "indigo",
        content: [
            {
                subtitle: "Processing Bookings",
                text: "We use your personal information primarily to process and confirm your travel bookings, issue tickets, arrange accommodations, and coordinate with airlines, hotels, and other travel service providers on your behalf.",
            },
            {
                subtitle: "Communication",
                text: "We send booking confirmations, itinerary updates, travel alerts, check-in reminders, and important service notifications. With your consent, we may also send promotional offers, newsletters, and personalized travel recommendations.",
            },
            {
                subtitle: "Improving Our Services",
                text: "We analyze usage patterns and booking data to improve our platform's functionality, enhance user experience, develop new features, and conduct internal research and analytics to better understand customer needs.",
            },
            {
                subtitle: "Fraud Prevention & Security",
                text: "We use your information to verify your identity, prevent fraudulent transactions, protect against unauthorized access, and ensure the security of our platform and your account.",
            },
        ],
    },
    {
        id: "data-sharing",
        title: "Sharing of Information",
        Icon: Share2,
        accent: "violet",
        content: [
            {
                subtitle: "Travel Service Providers",
                text: "To complete your bookings, we share necessary information with airlines, hotels, car rental companies, tour operators, and other travel service providers. These partners are required to handle your data in accordance with applicable privacy laws.",
            },
            {
                subtitle: "Payment Processors",
                text: "Your payment information is securely transmitted to our certified payment processing partners. We do not store full credit card numbers on our servers. All payment transactions are encrypted using industry-standard SSL technology.",
            },
            {
                subtitle: "Legal Requirements",
                text: "We may disclose your information if required to do so by law, court order, or governmental authority. This includes compliance with immigration authorities, customs agencies, or other regulatory bodies as mandated by applicable laws.",
            },
            {
                subtitle: "Business Transfers",
                text: "In the event of a merger, acquisition, or sale of assets, your personal information may be transferred to the acquiring entity. We will notify you via email and/or a prominent notice on our website before such transfer occurs.",
            },
        ],
    },
    {
        id: "cookies",
        title: "Cookies & Tracking",
        Icon: Cookie,
        accent: "amber",
        content: [
            {
                subtitle: "Essential Cookies",
                text: "These cookies are necessary for the website to function properly. They enable core functionality such as security, network management, and account authentication. You cannot opt out of these cookies as they are required for the site to work.",
            },
            {
                subtitle: "Analytics Cookies",
                text: "We use analytics cookies (such as Google Analytics) to understand how visitors interact with our website, measure the effectiveness of our features, and improve our platform. This data is aggregated and anonymized.",
            },
            {
                subtitle: "Marketing Cookies",
                text: "With your consent, we use marketing cookies to deliver personalized advertisements and track the effectiveness of our marketing campaigns across different platforms and partner websites.",
            },
            {
                subtitle: "Managing Cookies",
                text: "You can control cookie settings through your browser preferences. Note that disabling certain cookies may affect the functionality of our website. You can also opt out of interest-based advertising by visiting the Digital Advertising Alliance website.",
            },
        ],
    },
    {
        id: "data-security",
        title: "Data Security",
        Icon: ShieldCheck,
        accent: "emerald",
        content: [
            {
                subtitle: "Technical Safeguards",
                text: "We implement industry-standard security measures including 256-bit SSL encryption, firewalls, intrusion detection systems, and regular security audits to protect your personal information from unauthorized access, alteration, disclosure, or destruction.",
            },
            {
                subtitle: "Data Retention",
                text: "We retain your personal information for as long as your account is active or as needed to provide services. Booking records are retained for 7 years for compliance with financial and tax regulations. After this period, data is securely deleted or anonymized.",
            },
            {
                subtitle: "Breach Notification",
                text: "In the unlikely event of a data breach that may affect your personal information, we will notify you and relevant authorities within 72 hours of becoming aware of the breach, as required by applicable data protection laws.",
            },
        ],
    },
    {
        id: "your-rights",
        title: "Your Rights",
        Icon: Scale,
        accent: "sky",
        content: [
            {
                subtitle: "Access & Portability",
                text: "You have the right to request a copy of the personal information we hold about you and to receive it in a structured, machine-readable format. Submit your request through your account settings or contact our Privacy Team.",
            },
            {
                subtitle: "Correction & Deletion",
                text: "You may update or correct your personal information at any time through your account settings. You also have the right to request deletion of your personal data, subject to certain legal obligations that may require us to retain specific information.",
            },
            {
                subtitle: "Opt-Out",
                text: "You can opt out of marketing communications at any time by clicking the 'unsubscribe' link in any email, updating your notification preferences in your account, or contacting our support team. You may still receive transactional messages related to your bookings.",
            },
            {
                subtitle: "Complaints",
                text: "If you believe we have not handled your personal information appropriately, you have the right to file a complaint with your local data protection authority. We encourage you to contact us first so we can address your concerns directly.",
            },
        ],
    },
    {
        id: "third-party",
        title: "Third-Party Links",
        Icon: Link2,
        accent: "rose",
        content: [
            {
                subtitle: "External Websites",
                text: "Our platform may contain links to third-party websites, including airline sites, hotel booking platforms, travel insurance providers, and tourism boards. We are not responsible for the privacy practices of these external sites and encourage you to review their privacy policies.",
            },
            {
                subtitle: "Social Media Integration",
                text: "Our website may include social media features such as share buttons. These features may collect your IP address and which page you are visiting, and may set a cookie to enable the feature. Your interactions with these features are governed by the privacy policy of the respective social media company.",
            },
        ],
    },
    {
        id: "children",
        title: "Children's Privacy",
        Icon: Baby,
        accent: "pink",
        content: [
            {
                subtitle: "Age Restrictions",
                text: "Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately and we will delete such information.",
            },
            {
                subtitle: "Family Bookings",
                text: "When booking travel for minors, the responsible adult making the booking accepts these privacy terms on behalf of the minor travelers. Passport and identification information for minors is processed solely for the purpose of completing travel arrangements.",
            },
        ],
    },
    {
        id: "contact",
        title: "Contact Us",
        Icon: Mail,
        accent: "teal",
        content: [
            {
                subtitle: "Privacy Team",
                text: "If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact our dedicated Privacy Team at privacy@yourtravelwebsite.com or write to us at: Privacy Officer, YourTravel Pvt. Ltd., 1st Floor, Tower A, Tech Park, Bengaluru – 560103, Karnataka, India.",
            },
            {
                subtitle: "Response Time",
                text: "We aim to respond to all privacy-related queries within 30 days of receipt. For urgent matters related to potential data breaches or security concerns, please mark your email as 'URGENT – Privacy' and we will prioritize your request.",
            },
        ],
    },
];

type AccentKey = "blue" | "indigo" | "violet" | "amber" | "emerald" | "sky" | "rose" | "pink" | "teal";

const accentMap: Record<AccentKey, { iconBg: string; text: string; dot: string }> = {
    blue: { iconBg: "bg-blue-100", text: "text-blue-600", dot: "bg-blue-500" },
    indigo: { iconBg: "bg-indigo-100", text: "text-indigo-600", dot: "bg-indigo-500" },
    violet: { iconBg: "bg-violet-100", text: "text-violet-600", dot: "bg-violet-500" },
    amber: { iconBg: "bg-amber-100", text: "text-amber-600", dot: "bg-amber-500" },
    emerald: { iconBg: "bg-emerald-100", text: "text-emerald-600", dot: "bg-emerald-500" },
    sky: { iconBg: "bg-sky-100", text: "text-sky-600", dot: "bg-sky-500" },
    rose: { iconBg: "bg-rose-100", text: "text-rose-600", dot: "bg-rose-500" },
    pink: { iconBg: "bg-pink-100", text: "text-pink-600", dot: "bg-pink-500" },
    teal: { iconBg: "bg-teal-100", text: "text-teal-600", dot: "bg-teal-500" },
};

const certifications = [
    { label: "GDPR Compliant", cls: "bg-blue-50   text-blue-700   border-blue-200" },
    { label: "PDPA Compliant", cls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
    { label: "PCI DSS Certified", cls: "bg-violet-50 text-violet-700 border-violet-200" },
    { label: "ISO 27001", cls: "bg-amber-50  text-amber-700  border-amber-200" },
    { label: "SSL Secured", cls: "bg-slate-100 text-slate-700  border-slate-300" },
];

export default function PrivacyPolicy() {
    const [openSection, setOpenSection] = useState<string | null>(null);

    const toggle = (id: string) =>
        setOpenSection((prev) => (prev === id ? null : id));

    return (
        <div className="min-h-screen bg-slate-50">

            {/* ── Hero ── */}
            <div className="bg-[#1a56db] relative overflow-hidden">
                <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-white/5 pointer-events-none" />
                <div className="absolute bottom-0 left-1/3 w-52 h-52 rounded-full bg-white/5 pointer-events-none" />

                <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-16 md:py-20">
                    <div className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 rounded-md px-3 py-1 mb-6">
                        <Lock size={12} className="text-blue-200" />
                        <span className="text-xs text-blue-100 font-medium tracking-wide">
                            Last updated: April 25, 2026
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 leading-tight">
                        Privacy Policy
                    </h1>
                    <p className="text-blue-200 text-base md:text-lg max-w-lg leading-relaxed">
                        We believe transparency is the foundation of trust. Here's exactly
                        how we handle your data when you book with us.
                    </p>

                    <div className="flex flex-wrap gap-8 mt-8">
                        {[
                            { label: "Data encrypted", value: "256-bit SSL" },
                            { label: "Retention max", value: "7 years" },
                            { label: "Breach response", value: "72 hours" },
                        ].map((s) => (
                            <div key={s.label} className="flex flex-col gap-0.5">
                                <span className="text-white font-semibold text-lg">{s.value}</span>
                                <span className="text-blue-300 text-xs">{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Body ── */}
            <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex gap-8">

                {/* Sidebar */}
                <aside className="hidden lg:block w-56 flex-shrink-0">
                    <nav className="bg-white border border-slate-200 rounded-xl overflow-hidden sticky top-6">
                        <div className="px-4 py-3 border-b border-slate-100">
                            <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                                On this page
                            </p>
                        </div>
                        <ul className="py-2">
                            {sections.map((s) => {
                                const a = accentMap[s.accent as AccentKey];
                                return (
                                    <li key={s.id}>
                                        <a
                                            href={`#${s.id}`}
                                            onClick={() => setOpenSection(s.id)}
                                            className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors group"
                                        >
                                            <s.Icon size={14} className={`flex-shrink-0 ${a.text}`} />
                                            <span className="leading-tight">{s.title}</span>
                                            <ArrowRight
                                                size={11}
                                                className="ml-auto text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity"
                                            />
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>
                </aside>

                {/* Main content */}
                <main className="flex-1 min-w-0 space-y-3">

                    {/* Notice */}
                    <div className="flex gap-3 bg-amber-50 border border-amber-200 rounded-xl px-5 py-4">
                        <Info size={17} className="text-amber-600 flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="text-sm font-semibold text-amber-800 mb-0.5">
                                Please read carefully
                            </p>
                            <p className="text-sm text-amber-700 leading-relaxed">
                                This policy applies to all services offered by YourTravel Pvt. Ltd.
                                By using our platform, you agree to the practices described here.
                            </p>
                        </div>
                    </div>

                    {/* Sections */}
                    {sections.map((section) => {
                        const a = accentMap[section.accent as AccentKey];
                        const isOpen = openSection === section.id;

                        return (
                            <div
                                key={section.id}
                                id={section.id}
                                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
                            >
                                <button
                                    onClick={() => toggle(section.id)}
                                    className="w-full flex items-center gap-4 px-5 py-4 text-left hover:bg-slate-50 transition-colors group"
                                >
                                    <div className={`flex-shrink-0 w-9 h-9 rounded-lg ${a.iconBg} flex items-center justify-center`}>
                                        <section.Icon size={17} className={a.text} />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <h2 className="text-[15px] font-semibold text-slate-800">
                                            {section.title}
                                        </h2>
                                        <p className="text-xs text-slate-400 mt-0.5">
                                            {section.content.length} topic{section.content.length > 1 ? "s" : ""}
                                        </p>
                                    </div>

                                    <ChevronDown
                                        size={17}
                                        className={`flex-shrink-0 text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                                    />
                                </button>

                                {isOpen && (
                                    <div className="border-t border-slate-100 px-5 pt-4 pb-5">
                                        <div className="space-y-5">
                                            {section.content.map((item, idx) => (
                                                <div key={idx} className="flex gap-3">
                                                    <div className={`mt-2 flex-shrink-0 w-1.5 h-1.5 rounded-full ${a.dot}`} />
                                                    <div>
                                                        <h3 className="text-sm font-semibold text-slate-700 mb-1">
                                                            {item.subtitle}
                                                        </h3>
                                                        <p className="text-sm text-slate-500 leading-relaxed">
                                                            {item.text}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}

                    {/* Certifications */}
                    <div className="bg-white border border-slate-200 rounded-xl px-5 py-5">
                        <div className="flex items-center gap-2 mb-4">
                            <ShieldCheck size={15} className="text-emerald-600" />
                            <h2 className="text-sm font-semibold text-slate-700">
                                Compliance & Certifications
                            </h2>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {certifications.map((c) => (
                                <span
                                    key={c.label}
                                    className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border ${c.cls}`}
                                >
                                    <CheckCircle2 size={11} />
                                    {c.label}
                                </span>
                            ))}
                        </div>
                    </div>

                    

                </main>
            </div>
        </div>
    );
}