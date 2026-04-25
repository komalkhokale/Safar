"use client";
import { useState } from "react";
import {
    FileText,
    UserCheck,
    CreditCard,
    RefreshCcw,
    AlertTriangle,
    Globe,
    Copyright,
    Ban,
    Gavel,
    PhoneCall,
    ChevronDown,
    ArrowRight,
    Plane,
    CheckCircle2,
    ShieldCheck,
    Clock,
    Info,
    BookOpen,
} from "lucide-react";

const sections = [
    {
        id: "acceptance",
        title: "Acceptance of Terms",
        Icon: FileText,
        accent: "blue",
        badge: "Important",
        content: [
            {
                subtitle: "Agreement to Terms",
                text: "By accessing or using YourTravel's website, mobile application, or any of our services, you confirm that you are at least 18 years of age, have read and understood these Terms of Service, and agree to be legally bound by them. If you do not agree, please do not use our services.",
            },
            {
                subtitle: "Updates to Terms",
                text: "We reserve the right to modify these Terms at any time. We will notify registered users of significant changes via email or a prominent notice on our platform. Your continued use of our services after such modifications constitutes your acceptance of the updated Terms.",
            },
            {
                subtitle: "Applicability",
                text: "These Terms apply to all visitors, users, and others who access or use our services, including but not limited to travelers, guests, and corporate account holders. These Terms form a legally binding agreement between you and YourTravel Pvt. Ltd.",
            },
        ],
    },
    {
        id: "user-accounts",
        title: "User Accounts",
        Icon: UserCheck,
        accent: "indigo",
        badge: null,
        content: [
            {
                subtitle: "Account Registration",
                text: "To access certain features of our platform, you must register for an account. You agree to provide accurate, current, and complete information during registration and to update such information to keep it accurate, current, and complete at all times.",
            },
            {
                subtitle: "Account Security",
                text: "You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must immediately notify us of any unauthorized use of your account or any other breach of security.",
            },
            {
                subtitle: "Account Termination",
                text: "We reserve the right to suspend or terminate your account at our sole discretion, without notice, for conduct that we believe violates these Terms or is harmful to other users, us, third parties, or for any other reason.",
            },
        ],
    },
    {
        id: "bookings-payments",
        title: "Bookings & Payments",
        Icon: CreditCard,
        accent: "violet",
        badge: null,
        content: [
            {
                subtitle: "Booking Confirmation",
                text: "A booking is confirmed only upon receipt of full payment and issuance of a confirmation email. YourTravel acts as an intermediary between you and the travel service providers (airlines, hotels, etc.) and is not responsible for their individual terms and conditions.",
            },
            {
                subtitle: "Pricing & Taxes",
                text: "All prices displayed are in Indian Rupees (INR) unless stated otherwise and are inclusive of applicable taxes. Prices are subject to change without notice until a booking is confirmed. Dynamic pricing may apply based on availability and demand.",
            },
            {
                subtitle: "Payment Methods",
                text: "We accept major credit/debit cards, net banking, UPI, wallets, and EMI options. All transactions are processed through secure, PCI DSS-certified payment gateways. YourTravel does not store your complete card details on its servers.",
            },
            {
                subtitle: "Failed Transactions",
                text: "In case of a failed transaction where the amount has been debited from your account, the amount will be automatically refunded within 7–10 working days to your original payment method. Please contact our support team if you face any issues.",
            },
        ],
    },
    {
        id: "cancellation-refunds",
        title: "Cancellation & Refunds",
        Icon: RefreshCcw,
        accent: "amber",
        badge: null,
        content: [
            {
                subtitle: "Cancellation Policy",
                text: "Cancellation policies vary depending on the type of booking (flight, hotel, holiday package) and the specific fare or rate selected. Cancellation charges, if any, are determined by the respective airline or hotel and will be communicated at the time of booking.",
            },
            {
                subtitle: "Refund Processing",
                text: "Approved refunds are processed within 5–7 business days for credit/debit cards, and within 2–3 business days for net banking and wallet transactions. The actual credit to your account may take additional time depending on your bank.",
            },
            {
                subtitle: "Non-Refundable Bookings",
                text: "Certain promotional fares, special deals, and last-minute bookings may be non-refundable. This will be clearly indicated at the time of booking. We strongly recommend purchasing travel insurance for such bookings.",
            },
            {
                subtitle: "Force Majeure",
                text: "In cases of cancellations due to extraordinary circumstances beyond our control (natural disasters, pandemics, government travel restrictions, etc.), refunds will be subject to the policies of the individual service providers and applicable government regulations.",
            },
        ],
    },
    {
        id: "prohibited-conduct",
        title: "Prohibited Conduct",
        Icon: Ban,
        accent: "rose",
        badge: null,
        content: [
            {
                subtitle: "Misuse of Platform",
                text: "You agree not to use our platform for any unlawful purpose or in any way that could damage, disable, overburden, or impair our services. Unauthorized scraping, data harvesting, or use of automated tools to access our platform is strictly prohibited.",
            },
            {
                subtitle: "False Information",
                text: "Providing false or misleading information during booking, registration, or any interaction with our services is a violation of these Terms and may result in immediate account termination and potential legal action.",
            },
            {
                subtitle: "Fraudulent Activities",
                text: "Any attempt to make fraudulent bookings, use stolen payment methods, engage in chargeback fraud, or exploit any promotions or discounts in bad faith will result in permanent account suspension and may be reported to relevant law enforcement authorities.",
            },
        ],
    },
    {
        id: "liability",
        title: "Limitation of Liability",
        Icon: AlertTriangle,
        accent: "orange",
        badge: null,
        content: [
            {
                subtitle: "Service Interruptions",
                text: "YourTravel shall not be liable for any direct, indirect, incidental, special, or consequential damages resulting from the use or inability to use our services, including but not limited to service interruptions, data loss, or technical failures.",
            },
            {
                subtitle: "Third-Party Services",
                text: "We act as an intermediary and are not responsible for the quality, safety, or accuracy of services provided by third-party travel providers including airlines, hotels, and tour operators. Any disputes with service providers must be resolved directly with them.",
            },
            {
                subtitle: "Maximum Liability",
                text: "To the maximum extent permitted by law, YourTravel's total liability to you for any claim arising from or related to these Terms or our services shall not exceed the total amount paid by you for the specific booking that gave rise to the claim.",
            },
        ],
    },
    {
        id: "intellectual-property",
        title: "Intellectual Property",
        Icon: Copyright,
        accent: "emerald",
        badge: null,
        content: [
            {
                subtitle: "Ownership",
                text: "All content on our platform, including text, graphics, logos, icons, images, audio clips, and software, is the property of YourTravel Pvt. Ltd. or its content suppliers and is protected by applicable intellectual property laws.",
            },
            {
                subtitle: "Permitted Use",
                text: "You are granted a limited, non-exclusive, non-transferable license to access and use our platform for personal, non-commercial purposes only. You may not reproduce, distribute, modify, or create derivative works of any content without our explicit written consent.",
            },
            {
                subtitle: "User Content",
                text: "By submitting reviews, photos, or other content to our platform, you grant YourTravel a worldwide, royalty-free, non-exclusive license to use, reproduce, modify, and display such content in connection with our services.",
            },
        ],
    },
    {
        id: "governing-law",
        title: "Governing Law & Disputes",
        Icon: Gavel,
        accent: "sky",
        badge: null,
        content: [
            {
                subtitle: "Applicable Law",
                text: "These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts in Bengaluru, Karnataka, India.",
            },
            {
                subtitle: "Dispute Resolution",
                text: "Before initiating any legal proceedings, both parties agree to attempt to resolve any dispute through good-faith negotiation for a period of 30 days. If the dispute cannot be resolved through negotiation, it shall be submitted to binding arbitration under the Arbitration and Conciliation Act, 1996.",
            },
            {
                subtitle: "Class Action Waiver",
                text: "You agree that any dispute resolution proceedings will be conducted only on an individual basis and not in a class, consolidated, or representative action. You waive any right to participate in a class action lawsuit or class-wide arbitration.",
            },
        ],
    },
    {
        id: "third-party",
        title: "Third-Party Services",
        Icon: Globe,
        accent: "teal",
        badge: null,
        content: [
            {
                subtitle: "External Links",
                text: "Our platform may contain links to third-party websites or services. These links are provided for your convenience only. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party websites or services.",
            },
            {
                subtitle: "Partner Integrations",
                text: "We may integrate third-party services such as payment gateways, mapping services, and analytics tools. Your use of such integrated services is subject to the respective third-party's terms and conditions and privacy policies.",
            },
        ],
    },
    {
        id: "contact",
        title: "Contact & Support",
        Icon: PhoneCall,
        accent: "pink",
        badge: null,
        content: [
            {
                subtitle: "Customer Support",
                text: "For any queries, complaints, or feedback regarding our services or these Terms, please reach out to our support team at support@yourtravelwebsite.com or call our 24/7 helpline at 1800-XXX-XXXX (toll-free). We aim to respond to all queries within 24 hours.",
            },
            {
                subtitle: "Grievance Officer",
                text: "In accordance with the Information Technology Act, 2000, and rules made thereunder, the name and contact details of the Grievance Officer are: Mr. Rahul Sharma, YourTravel Pvt. Ltd., 1st Floor, Tower A, Tech Park, Bengaluru – 560103. Email: grievance@yourtravelwebsite.com.",
            },
        ],
    },
];

type AccentKey =
    | "blue" | "indigo" | "violet" | "amber" | "orange"
    | "rose" | "emerald" | "sky" | "teal" | "pink";

const accentMap: Record<AccentKey, { iconBg: string; text: string; dot: string; badge: string }> = {
    blue: { iconBg: "bg-blue-100", text: "text-blue-600", dot: "bg-blue-500", badge: "bg-blue-100 text-blue-700 border-blue-200" },
    indigo: { iconBg: "bg-indigo-100", text: "text-indigo-600", dot: "bg-indigo-500", badge: "bg-indigo-100 text-indigo-700 border-indigo-200" },
    violet: { iconBg: "bg-violet-100", text: "text-violet-600", dot: "bg-violet-500", badge: "bg-violet-100 text-violet-700 border-violet-200" },
    amber: { iconBg: "bg-amber-100", text: "text-amber-600", dot: "bg-amber-500", badge: "bg-amber-100 text-amber-700 border-amber-200" },
    orange: { iconBg: "bg-orange-100", text: "text-orange-600", dot: "bg-orange-500", badge: "bg-orange-100 text-orange-700 border-orange-200" },
    rose: { iconBg: "bg-rose-100", text: "text-rose-600", dot: "bg-rose-500", badge: "bg-rose-100 text-rose-700 border-rose-200" },
    emerald: { iconBg: "bg-emerald-100", text: "text-emerald-600", dot: "bg-emerald-500", badge: "bg-emerald-100 text-emerald-700 border-emerald-200" },
    sky: { iconBg: "bg-sky-100", text: "text-sky-600", dot: "bg-sky-500", badge: "bg-sky-100 text-sky-700 border-sky-200" },
    teal: { iconBg: "bg-teal-100", text: "text-teal-600", dot: "bg-teal-500", badge: "bg-teal-100 text-teal-700 border-teal-200" },
    pink: { iconBg: "bg-pink-100", text: "text-pink-600", dot: "bg-pink-500", badge: "bg-pink-100 text-pink-700 border-pink-200" },
};

const highlights = [
    { Icon: Clock, label: "Effective Date", value: "April 25, 2026" },
    { Icon: BookOpen, label: "Version", value: "v3.1" },
    { Icon: ShieldCheck, label: "Jurisdiction", value: "India (IPC)" },
    { Icon: CheckCircle2, label: "Governed Under", value: "IT Act, 2000" },
];

export default function TermsOfService() {
    const [openSection, setOpenSection] = useState<string | null>(null);
    const [menuOpen, setMenuOpen] = useState(false);

    const toggle = (id: string) =>
        setOpenSection((prev) => (prev === id ? null : id));

    return (
        <div className="min-h-screen bg-slate-50">

            {/* ── Hero ── */}
            <div className="bg-[#0f3460] relative overflow-hidden">
                <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5 pointer-events-none" />
                <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />
                <div className="absolute top-10 left-10 w-24 h-24 rounded-full bg-white/5 pointer-events-none" />

                <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-14 md:py-20">
                    {/* Tag */}
                    <div className="inline-flex items-center gap-1.5 bg-white/10 border border-white/20 rounded-md px-3 py-1 mb-6">
                        <Gavel size={12} className="text-slate-300" />
                        <span className="text-xs text-slate-200 font-medium tracking-wide">
                            Legal Document · Effective April 25, 2026
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-3 leading-tight">
                        Terms of Service
                    </h1>
                    <p className="text-slate-300 text-base md:text-lg max-w-xl leading-relaxed">
                        Please read these terms carefully before using YourTravel's platform.
                        Using our services means you agree to these terms.
                    </p>

                    {/* Highlight stat cards */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
                        {highlights.map(({ Icon, label, value }) => (
                            <div
                                key={label}
                                className="bg-white/10 border border-white/15 rounded-xl px-4 py-3 flex flex-col gap-1.5"
                            >
                                <Icon size={15} className="text-slate-300" />
                                <span className="text-white font-semibold text-sm">{value}</span>
                                <span className="text-slate-400 text-xs leading-tight">{label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── Body ── */}
            <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 lg:flex gap-8">

                {/* ── Sidebar (desktop) ── */}
                <aside className="hidden lg:block w-60 flex-shrink-0">
                    <nav className="bg-white border border-slate-200 rounded-xl overflow-hidden sticky top-6">
                        <div className="px-4 py-3 border-b border-slate-100">
                            <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                                Contents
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
                                            <span className="leading-tight flex-1">{s.title}</span>
                                            <ArrowRight
                                                size={11}
                                                className="text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity"
                                            />
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>
                </aside>

                {/* ── Mobile section jump menu ── */}
                <div className="lg:hidden mb-4">
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="w-full flex items-center justify-between bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700"
                    >
                        <div className="flex items-center gap-2">
                            <BookOpen size={15} className="text-slate-500" />
                            <span>Jump to section</span>
                        </div>
                        <ChevronDown
                            size={16}
                            className={`text-slate-400 transition-transform ${menuOpen ? "rotate-180" : ""}`}
                        />
                    </button>
                    {menuOpen && (
                        <div className="mt-1 bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                            {sections.map((s) => {
                                const a = accentMap[s.accent as AccentKey];
                                return (
                                    <a
                                        key={s.id}
                                        href={`#${s.id}`}
                                        onClick={() => { setOpenSection(s.id); setMenuOpen(false); }}
                                        className="flex items-center gap-2.5 px-4 py-3 text-sm text-slate-600 hover:bg-slate-50 border-b border-slate-100 last:border-0 transition-colors"
                                    >
                                        <s.Icon size={14} className={`flex-shrink-0 ${a.text}`} />
                                        {s.title}
                                    </a>
                                );
                            })}
                        </div>
                    )}
                </div>

                {/* ── Main ── */}
                <main className="flex-1 min-w-0 space-y-3">

                    {/* Notice */}
                    <div className="flex gap-3 bg-blue-50 border border-blue-200 rounded-xl px-5 py-4">
                        <Info size={17} className="text-blue-600 flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="text-sm font-semibold text-blue-800 mb-0.5">
                                Binding Legal Agreement
                            </p>
                            <p className="text-sm text-blue-700 leading-relaxed">
                                These Terms of Service constitute a legally binding agreement
                                between you and YourTravel Pvt. Ltd. By using our platform, you
                                accept these terms in full. Please read each section carefully.
                            </p>
                        </div>
                    </div>

                    {/* Section cards */}
                    {sections.map((section, index) => {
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
                                    className="w-full flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-4 text-left hover:bg-slate-50 transition-colors group"
                                >
                                    {/* Section number */}
                                    <span className="hidden sm:flex flex-shrink-0 w-6 h-6 rounded-full bg-slate-100 items-center justify-center text-[11px] font-bold text-slate-400">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    {/* Icon */}
                                    <div
                                        className={`flex-shrink-0 w-9 h-9 rounded-lg ${a.iconBg} flex items-center justify-center`}
                                    >
                                        <section.Icon size={17} className={a.text} />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center flex-wrap gap-2">
                                            <h2 className="text-[15px] font-semibold text-slate-800">
                                                {section.title}
                                            </h2>
                                            {section.badge && (
                                                <span
                                                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${a.badge}`}
                                                >
                                                    {section.badge}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-xs text-slate-400 mt-0.5">
                                            {section.content.length} clause
                                            {section.content.length > 1 ? "s" : ""}
                                        </p>
                                    </div>

                                    <ChevronDown
                                        size={17}
                                        className={`flex-shrink-0 text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                                    />
                                </button>

                                {isOpen && (
                                    <div className="border-t border-slate-100 px-4 sm:px-5 pt-4 pb-5">
                                        <div className="space-y-5">
                                            {section.content.map((item, idx) => (
                                                <div key={idx} className="flex gap-3">
                                                    <div
                                                        className={`mt-2 flex-shrink-0 w-1.5 h-1.5 rounded-full ${a.dot}`}
                                                    />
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

                    {/* Agreement CTA */}
                    <div className="bg-[#0f3460] rounded-xl px-5 sm:px-6 py-6 flex flex-col sm:flex-row sm:items-center gap-4">
                        <div className="flex-1">
                            <h3 className="text-white font-semibold text-base mb-1">
                                Questions about these terms?
                            </h3>
                            <p className="text-slate-300 text-sm leading-relaxed">
                                Our legal team is available to clarify any section of these
                                terms. Reach out before making any booking.
                            </p>
                        </div>
                        <a
                            href="mailto:legal@yourtravelwebsite.com"
                            className="flex-shrink-0 inline-flex items-center gap-2 bg-white text-[#0f3460] text-sm font-semibold px-5 py-2.5 rounded-lg hover:bg-slate-100 transition-colors"
                        >
                            <PhoneCall size={14} />
                            Contact Legal Team
                        </a>
                    </div>

                    
                </main>
            </div>
        </div>
    );
}