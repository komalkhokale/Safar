// "use client";

// import { useState } from "react";
// import { BookingDetails } from "@/data/hotelTypes";

// interface BookingFormProps {
//     hotel: {
//         amenities: { icon: string; label: string }[];
//         policies: {
//             checkIn: string;
//             checkOut: string;
//             pets: boolean;
//             smoking: boolean;
//             parties: boolean;
//         };
//     };
//     initialData?: Partial<BookingDetails>;
//     onSubmit: (data: Partial<BookingDetails>) => void;
//     isSubmitting?: boolean;
// }

// export default function BookingForm({
//     hotel,
//     initialData = {},
//     onSubmit,
//     isSubmitting = false,
// }: BookingFormProps) {

//     const [form, setForm] = useState<Partial<BookingDetails>>({
//         bedOption: "2 separate beds",
//         firstName: "",
//         lastName: "",
//         email: "",
//         phone: "",
//         cardName: "",
//         cardNumber: "",
//         cardExpiry: "",
//         cardCvc: "",
//         ...initialData,
//     });

//     function set(key: keyof BookingDetails, val: string) {
//         setForm((prev) => ({ ...prev, [key]: val }));
//     }

//     function handleSubmit() {
//         if (!form.firstName || !form.lastName || !form.email || !form.phone) {
//             alert("Fill personal details");
//             return;
//         }
//         if (!form.cardName || !form.cardNumber || !form.cardExpiry || !form.cardCvc) {
//             alert("Fill payment details");
//             return;
//         }
//         onSubmit(form);
//     }

//     return (
//         <div className="space-y-8">

//             {/* AMENITIES */}
//             <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition">
//                 <h2 className="text-lg font-bold text-gray-900 mb-4">🏨 Property amenities</h2>

//                 <div className="flex flex-wrap gap-2 mb-5">
//                     {hotel.amenities.map((a) => (
//                         <span
//                             key={a.label}
//                             className="px-3 py-1 text-xs rounded-full bg-blue-50 text-blue-700 font-medium"
//                         >
//                             ✓ {a.label}
//                         </span>
//                     ))}
//                 </div>

//                 <label className="block text-sm font-medium text-gray-600 mb-2">
//                     Bed option
//                 </label>
//                 <select
//                     value={form.bedOption}
//                     onChange={(e) => set("bedOption", e.target.value)}
//                     className="w-full max-w-xs rounded-xl border border-gray-300 px-4 py-2.5 text-sm
//                      focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                 >
//                     <option>2 separate beds</option>
//                     <option>1 king size bed</option>
//                     <option>1 queen size bed</option>
//                 </select>
//             </section>

//             {/* PERSONAL */}
//             <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition">
//                 <h2 className="text-lg font-bold text-gray-900 mb-4">👤 Personal details</h2>

//                 <div className="grid md:grid-cols-2 gap-4">

//                     <input
//                         type="text"
//                         placeholder="First name"
//                         value={form.firstName}
//                         onChange={(e) => set("firstName", e.target.value)}
//                         className="rounded-xl border border-gray-300 px-4 py-3 text-sm
//                        focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                     />

//                     <input
//                         type="text"
//                         placeholder="Last name"
//                         value={form.lastName}
//                         onChange={(e) => set("lastName", e.target.value)}
//                         className="rounded-xl border border-gray-300 px-4 py-3 text-sm
//                        focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                     />

//                     <input
//                         type="email"
//                         placeholder="Email address"
//                         value={form.email}
//                         onChange={(e) => set("email", e.target.value)}
//                         className="rounded-xl border border-gray-300 px-4 py-3 text-sm col-span-2
//                        focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                     />

//                     <input
//                         type="tel"
//                         placeholder="Phone number"
//                         value={form.phone}
//                         onChange={(e) => set("phone", e.target.value)}
//                         className="rounded-xl border border-gray-300 px-4 py-3 text-sm col-span-2
//                        focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                     />

//                 </div>
//             </section>

//             {/* PAYMENT */}
//             <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition">
//                 <h2 className="text-lg font-bold text-gray-900 mb-4">💳 Payment details</h2>

//                 <div className="space-y-4">

//                     <input
//                         type="text"
//                         placeholder="Name on card"
//                         value={form.cardName}
//                         onChange={(e) => set("cardName", e.target.value)}
//                         className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm
//                        focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                     />

//                     <input
//                         type="text"
//                         placeholder="•••• •••• •••• ••••"
//                         value={form.cardNumber}
//                         onChange={(e) => {
//                             const val = e.target.value.replace(/\D/g, "").slice(0, 16);
//                             set("cardNumber", val.replace(/(.{4})/g, "$1 ").trim());
//                         }}
//                         className="w-full rounded-xl border border-gray-300 px-4 py-3 text-sm font-mono
//                        focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                     />

//                     <div className="flex gap-3">
//                         <input
//                             type="text"
//                             placeholder="MM/YY"
//                             value={form.cardExpiry}
//                             onChange={(e) => {
//                                 let val = e.target.value.replace(/\D/g, "").slice(0, 4);
//                                 if (val.length >= 3) val = val.slice(0, 2) + "/" + val.slice(2);
//                                 set("cardExpiry", val);
//                             }}
//                             className="flex-1 rounded-xl border border-gray-300 px-4 py-3 text-sm
//                          focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                         />

//                         <input
//                             type="text"
//                             placeholder="CVC"
//                             value={form.cardCvc}
//                             onChange={(e) =>
//                                 set("cardCvc", e.target.value.replace(/\D/g, "").slice(0, 3))
//                             }
//                             className="w-28 rounded-xl border border-gray-300 px-4 py-3 text-sm
//                          focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
//                         />
//                     </div>

//                 </div>
//             </section>

//             {/* RULES */}
//             <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition">
//                 <h2 className="text-lg font-bold text-gray-900 mb-4">📜 House rules</h2>

//                 <div className="grid grid-cols-2 gap-4 text-sm mb-4">
//                     <div>
//                         <p className="text-gray-500">Check-in</p>
//                         <p className="font-semibold">{hotel.policies.checkIn}</p>
//                     </div>
//                     <div>
//                         <p className="text-gray-500">Check-out</p>
//                         <p className="font-semibold">{hotel.policies.checkOut}</p>
//                     </div>
//                 </div>

//                 <div className="flex flex-wrap gap-4 text-sm">
//                     {!hotel.policies.pets && <span className="text-red-500">✕ No pets</span>}
//                     {!hotel.policies.smoking && <span className="text-red-500">✕ No smoking</span>}
//                     {!hotel.policies.parties && <span className="text-red-500">✕ No parties</span>}
//                 </div>
//             </section>

//             {/* BUTTON */}
//             <button
//                 onClick={handleSubmit}
//                 disabled={isSubmitting}
//                 className="w-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-semibold py-3 rounded-xl transition"
//             >
//                 {isSubmitting ? "Processing..." : "Confirm booking"}
//             </button>

//         </div>
//     );
// }



"use client";

import { useState, useRef } from "react";
import { BookingDetails } from "@/data/hotelTypes";

export default function BookingForm({ hotel, onSubmit, isSubmitting = false }: any) {

    const [form, setForm] = useState<any>({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        cardName: "",
        cardNumber: "",
        cardExpiry: "",
        cardCvc: "",
    });

    const [errors, setErrors] = useState<any>({});

    const refs: any = {
        firstName: useRef(null),
        lastName: useRef(null),
        email: useRef(null),
        phone: useRef(null),
        cardName: useRef(null),
        cardNumber: useRef(null),
        cardExpiry: useRef(null),
        cardCvc: useRef(null),
    };

    function validateField(name: string, value: string) {
        if (!value.trim()) return "This field is required";

        if (name === "email" && !/\S+@\S+\.\S+/.test(value)) {
            return "Invalid email";
        }

        if (name === "cardNumber" && value.replace(/\s/g, "").length < 16) {
            return "Invalid card number";
        }

        if (name === "cardCvc" && value.length < 3) {
            return "Invalid CVC";
        }

        return "";
    }

    function handleChange(name: string, value: string) {
        setForm((prev: any) => ({ ...prev, [name]: value }));

        const error = validateField(name, value);
        setErrors((prev: any) => ({ ...prev, [name]: error }));
    }

    function handleSubmit() {
        const newErrors: any = {};

        Object.keys(form).forEach((key) => {
            const error = validateField(key, form[key]);
            if (error) newErrors[key] = error;
        });

        setErrors(newErrors);

        const firstErrorKey = Object.keys(newErrors)[0];
        if (firstErrorKey && refs[firstErrorKey]?.current) {
            refs[firstErrorKey].current.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });
            refs[firstErrorKey].current.focus();
            return;
        }

        onSubmit(form);
    }

    function getInputStyle(field: string) {
        if (errors[field]) return "border-red-400 ring-red-200";
        if (form[field]) return "border-green-400 ring-green-200";
        return "border-gray-200";
    }

    return (
        <div className="bg-gray-50 min-h-screen py-6">
            <div className="max-w-3xl mx-auto space-y-8">

                {/* PERSONAL */}
                <section className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        👤 Personal details
                    </h2>

                    <div className="grid md:grid-cols-2 gap-4">

                        {["firstName", "lastName"].map((field) => (
                            <div key={field}>
                                <input
                                    ref={refs[field]}
                                    type="text"
                                    placeholder={field === "firstName" ? "First name" : "Last name"}
                                    value={form[field]}
                                    onChange={(e) => handleChange(field, e.target.value)}
                                    className={`w-full px-4 py-3 rounded-xl text-sm bg-gray-50 outline-none transition
                    border ${getInputStyle(field)}
                    focus:bg-white focus:ring-2 focus:ring-blue-500`}
                                />
                                {errors[field] && (
                                    <p className="text-xs text-red-500 mt-1">{errors[field]}</p>
                                )}
                            </div>
                        ))}

                        <div className="col-span-2">
                            <input
                                ref={refs.email}
                                type="email"
                                placeholder="Email"
                                value={form.email}
                                onChange={(e) => handleChange("email", e.target.value)}
                                className={`w-full px-4 py-3 rounded-xl text-sm bg-gray-50 outline-none transition
                  border ${getInputStyle("email")}
                  focus:bg-white focus:ring-2 focus:ring-blue-500`}
                            />
                            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                        </div>

                        <div className="col-span-2">
                            <input
                                ref={refs.phone}
                                type="tel"
                                placeholder="Phone"
                                value={form.phone}
                                onChange={(e) => handleChange("phone", e.target.value)}
                                className={`w-full px-4 py-3 rounded-xl text-sm bg-gray-50 outline-none transition
                  border ${getInputStyle("phone")}
                  focus:bg-white focus:ring-2 focus:ring-blue-500`}
                            />
                            {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                        </div>

                    </div>
                </section>

                {/* PAYMENT */}
                <section className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition">
                    <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        💳 Payment
                    </h2>

                    <div className="space-y-4">

                        <div>
                            <input
                                ref={refs.cardName}
                                type="text"
                                placeholder="Name on card"
                                value={form.cardName}
                                onChange={(e) => handleChange("cardName", e.target.value)}
                                className={`w-full px-4 py-3 rounded-xl bg-gray-50 outline-none transition
                  border ${getInputStyle("cardName")}
                  focus:bg-white focus:ring-2 focus:ring-blue-500`}
                            />
                            {errors.cardName && <p className="text-xs text-red-500 mt-1">{errors.cardName}</p>}
                        </div>

                        <div>
                            <input
                                ref={refs.cardNumber}
                                type="text"
                                placeholder="•••• •••• •••• ••••"
                                value={form.cardNumber}
                                onChange={(e) => {
                                    const val = e.target.value.replace(/\D/g, "").slice(0, 16);
                                    handleChange("cardNumber", val.replace(/(.{4})/g, "$1 ").trim());
                                }}
                                className={`w-full px-4 py-3 rounded-xl bg-gray-50 outline-none font-mono
                  border ${getInputStyle("cardNumber")}
                  focus:bg-white focus:ring-2 focus:ring-blue-500`}
                            />
                            {errors.cardNumber && <p className="text-xs text-red-500 mt-1">{errors.cardNumber}</p>}
                        </div>

                        <div className="flex gap-3">

                            <div className="flex-1">
                                <input
                                    ref={refs.cardExpiry}
                                    type="text"
                                    placeholder="MM/YY"
                                    value={form.cardExpiry}
                                    onChange={(e) => {
                                        let val = e.target.value.replace(/\D/g, "").slice(0, 4);
                                        if (val.length >= 3) val = val.slice(0, 2) + "/" + val.slice(2);
                                        handleChange("cardExpiry", val);
                                    }}
                                    className={`w-full px-4 py-3 rounded-xl bg-gray-50 outline-none
                    border ${getInputStyle("cardExpiry")}
                    focus:bg-white focus:ring-2 focus:ring-blue-500`}
                                />
                                {errors.cardExpiry && <p className="text-xs text-red-500 mt-1">{errors.cardExpiry}</p>}
                            </div>

                            <div className="w-28">
                                <input
                                    ref={refs.cardCvc}
                                    type="text"
                                    placeholder="CVC"
                                    value={form.cardCvc}
                                    onChange={(e) =>
                                        handleChange("cardCvc", e.target.value.replace(/\D/g, "").slice(0, 3))
                                    }
                                    className={`w-full px-4 py-3 rounded-xl bg-gray-50 outline-none
                    border ${getInputStyle("cardCvc")}
                    focus:bg-white focus:ring-2 focus:ring-blue-500`}
                                />
                                {errors.cardCvc && <p className="text-xs text-red-500 mt-1">{errors.cardCvc}</p>}
                            </div>

                        </div>
                    </div>
                </section>

                {/* BUTTON */}
                <button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white font-semibold py-3 rounded-xl transition shadow-sm hover:shadow-md active:scale-95"
                >
                    {isSubmitting ? "Processing..." : "Confirm booking"}
                </button>

            </div>
        </div>
    );
}