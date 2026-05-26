import FAQ from "@/components/ui/Faq";

export default function FAQPage() {
    return (
        <main className="p-10 bg-gray-50 min-h-screen">
            <h1 className="text-3xl font-bold text-center mb-2">
                Frequently Asked Questions
            </h1>
            <p className="text-center text-sm text-gray-500 mb-10">
                Select a module and category to find answers
            </p>
            <FAQ />
        </main>
    );
}