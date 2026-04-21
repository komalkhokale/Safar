"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_DATA, FAQItem } from "@/data/Faq";

const MODULES = Object.keys(FAQ_DATA) as Array<keyof typeof FAQ_DATA>;

export default function FAQ() {
    const [selectedModule, setSelectedModule] = useState<string>(MODULES[0] ?? "");
    const [selectedCategory, setSelectedCategory] = useState<string>(
        Object.keys(FAQ_DATA[MODULES[0]] ?? {})[0] ?? ""
    );
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const categories = Object.keys(FAQ_DATA[selectedModule] ?? {});

    const faqItems: FAQItem[] =
        FAQ_DATA[selectedModule]?.[selectedCategory] ?? [];

    const handleModuleChange = (mod: string) => {
        setSelectedModule(mod);
        const firstCategory = Object.keys(FAQ_DATA[mod] ?? {})[0] ?? "";
        setSelectedCategory(firstCategory);
        setOpenIndex(null);
    };

    const handleCategoryChange = (cat: string) => {
        setSelectedCategory(cat);
        setOpenIndex(null);
    };

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="max-w-2xl mx-auto">
            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                {/* Module dropdown */}
                <div className="flex flex-col gap-1.5 flex-1">
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                        Module
                    </label>
                    <select
                        value={selectedModule}
                        onChange={(e) => handleModuleChange(e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-800 shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    >
                        {MODULES.map((mod) => (
                            <option key={mod} value={mod}>
                                {mod}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Category dropdown */}
                <div className="flex flex-col gap-1.5 flex-[2]">
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                        Category
                    </label>
                    <select
                        value={selectedCategory}
                        onChange={(e) => handleCategoryChange(e.target.value)}
                        className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-800 shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    >
                        {categories.map((cat) => (
                            <option key={cat} value={cat}>
                                {cat}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* FAQ accordion */}
            {faqItems.length === 0 ? (
                <p className="text-sm text-gray-400 py-6 text-center">
                    No FAQs available for this selection.
                </p>
            ) : (
                <div className="divide-y divide-gray-100 border-t border-b border-gray-100">
                    {faqItems.map((item, index) => (
                        <div key={index}>
                            <button
                                onClick={() => toggle(index)}
                                aria-expanded={openIndex === index}
                                className="w-full flex justify-between items-center py-4 px-1 text-left font-medium text-sm text-gray-900 hover:text-gray-500 transition-colors"
                            >
                                <span>{item.question}</span>
                                <ChevronDown
                                    className={`ml-4 h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200 ${openIndex === index ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            {openIndex === index && (
                                <div className="px-1 pb-4 text-sm text-gray-500 leading-relaxed">
                                    {item.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}