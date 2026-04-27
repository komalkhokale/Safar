export type FAQItem = {
    question: string;
    answer: string;
};

export type Faq = {
    [module: string]: {
        [category: string]: FAQItem[];
    };

};   
     

export const FAQ_DATA: Faq = {
    Hotel: {
        "General Travel Enquiries": [
            {
                question: "What amenities are included in my hotel stay?",
                answer:
                    "Amenities vary by property. Common inclusions are Wi-Fi, parking, and breakfast. Always check the hotel details page before booking.",
            },
            {
                question: "Can I request a specific room type?",
                answer:
                    "Yes, most hotels allow room preference requests. Select your preferred room type during booking. Requests are subject to availability at check-in.",
            },
            {
                question: "Is Wi-Fi available at all hotels?",
                answer:
                    "Most hotels offer Wi-Fi, though quality and cost vary. Some properties charge extra for high-speed connections. Check the hotel's amenities list.",
            },
        ],
        "Hotel Booking & Reservations": [
            {
                question: "How do I make a hotel reservation?",
                answer:
                    "Search your destination and dates, select a property, choose your room type, and complete payment. A confirmation email is sent immediately.",
            },
            {
                question: "Can I book a hotel for someone else?",
                answer:
                    "Yes. Enter the guest's name during checkout. Ensure the guest has the booking confirmation and a valid ID matching the reservation name.",
            },
            {
                question: "What is the minimum age to check in?",
                answer:
                    "Most hotels require the primary guest to be at least 18 years old. Some properties require guests to be 21+. This is noted in the hotel's policy section.",
            },
        ],
        "Hotel Payments & Charges": [
            {
                question: "When is my hotel payment charged?",
                answer:
                    "Payment timing depends on the rate type. Flexible rates are typically charged at check-in; non-refundable rates are charged immediately at booking.",
            },
            {
                question: "Are there any hidden fees at hotels?",
                answer:
                    "Some hotels charge resort fees, city taxes, or parking fees not included in the room rate. These are disclosed on the hotel details page before you confirm.",
            },
        ],
        "Hotel Changes & Refunds": [
            {
                question: "How do I modify my hotel booking?",
                answer:
                    "Go to My Bookings, select the reservation, and choose 'Modify Booking'. Changes are subject to availability and the hotel's amendment policy.",
            },
            {
                question: "What is the cancellation policy?",
                answer:
                    "Cancellation policies vary by rate. Flexible rates allow free cancellation up to a specified date. Non-refundable rates cannot be cancelled for a refund.",
            },
            {
                question: "How long does a hotel refund take?",
                answer:
                    "Refunds typically take 5–10 business days to appear on your statement, depending on your bank and payment method.",
            },
        ],
        "Hotel Policies & Details": [
            {
                question: "What is the standard check-in and check-out time?",
                answer:
                    "Standard check-in is 3:00 PM and check-out is 11:00 AM. Early check-in or late check-out may be available on request, subject to availability.",
            },
            {
                question: "Are pets allowed at hotels?",
                answer:
                    "Pet policies vary by property. Filter by 'Pet-Friendly' in the search to find suitable hotels. Additional fees may apply.",
            },
        ],
        "Technical Support": [
            {
                question: "The hotel booking page isn't loading. What should I do?",
                answer:
                    "Clear your browser cache and try again. If the issue persists, try a different browser or device. Contact support if the problem continues.",
            },
            {
                question: "I didn't receive my hotel confirmation email.",
                answer:
                    "Check your spam/junk folder first. If not found, log in to My Bookings to view your reservation. You can resend the confirmation from there.",
            },
        ],
    },

    Train: {
        "General Travel Enquiries": [
            {
                question: "Can I take my bicycle on the train?",
                answer:
                    "Bicycle policies vary by rail operator. Some trains have dedicated bike carriages; others require advance reservations. Check the operator's specific rules.",
            },
            {
                question: "Are there luggage restrictions on trains?",
                answer:
                    "Most train operators allow 2 bags without charge. Size and weight restrictions apply. Large or oversized luggage may require advance notice.",
            },
        ],
        "Booking & Ticket Information": [
            {
                question: "How do I book a train ticket?",
                answer:
                    "Enter your origin, destination, and travel date. Choose your service and seat class, then complete the payment. Your e-ticket is sent to your email.",
            },
            {
                question: "Can I choose my seat when booking?",
                answer:
                    "Seat selection is available for most long-distance routes. Choose your preferred carriage and seat during the booking flow before payment.",
            },
        ],
        "Changes, Cancellations & Tips": [
            {
                question: "How do I cancel my train ticket?",
                answer:
                    "Visit My Bookings, select the ticket, and follow the cancellation steps. Refund eligibility depends on the fare type and how far in advance you cancel.",
            },
            {
                question: "What happens if my train is delayed?",
                answer:
                    "If your train is significantly delayed, you may be eligible for compensation under the operator's delay repay scheme. File a claim within the operator's deadline.",
            },
        ],
        "Travel Disruption": [
            {
                question: "What should I do if my connecting train is cancelled?",
                answer:
                    "Speak to station staff or the operator's helpline immediately. You are usually entitled to re-routing at no extra cost if the cancellation was not your fault.",
            },
            {
                question: "Will I get a refund if my train is cancelled?",
                answer:
                    "Yes. If the operator cancels your train, you are entitled to a full refund regardless of the fare type. Contact the operator or our support team.",
            },
        ],
        Insurance: [
            {
                question: "Does travel insurance cover train delays?",
                answer:
                    "Most travel insurance policies include delay cover for public transport. Check the minimum delay threshold in your policy — typically 2–4 hours.",
            },
            {
                question: "How do I claim insurance for a missed train connection?",
                answer:
                    "Keep all boarding passes, delay certificates, and receipts. Submit a claim through your insurer with documentation of the delay and any extra costs incurred.",
            },
        ],
        "Technical Support": [
            {
                question: "My e-ticket QR code isn't scanning.",
                answer:
                    "Increase your screen brightness to maximum. If it still fails, show the booking reference number and your ID to the conductor as a backup.",
            },
        ],
    },

    Flight: {
        "Flight Travel Info": [
            {
                question: "How early should I arrive at the airport?",
                answer:
                    "Domestic flights: arrive 2 hours before departure. International flights: arrive 3 hours before. Check-in desks typically close 45 minutes before departure.",
            },
            {
                question: "What is the baggage allowance on my flight?",
                answer:
                    "Baggage allowance depends on your airline and fare class. Economy usually includes 7kg carry-on. Checked bags are often charged separately on low-cost carriers.",
            },
            {
                question: "Can I bring liquids in my carry-on?",
                answer:
                    "Liquids must be in containers of 100ml or less, placed in a single clear resealable bag (max 1 litre). This applies at most international airports.",
            },
        ],
        "Booking & Ticket Information": [
            {
                question: "How do I book a flight?",
                answer:
                    "Search for your route and dates, select a fare, add any extras like baggage, then complete payment. Your e-ticket is emailed to you within minutes.",
            },
            {
                question: "What is the difference between refundable and non-refundable fares?",
                answer:
                    "Refundable fares allow cancellation for a full or partial refund. Non-refundable fares cannot be refunded but may be changed for a fee depending on airline policy.",
            },
        ],
        "Changes, Cancellations & Tips": [
            {
                question: "How do I change the date of my flight?",
                answer:
                    "Go to My Bookings and select 'Change Flight'. Date changes are subject to fare difference and an amendment fee. Not available on all fare types.",
            },
            {
                question: "Tips for getting cheap last-minute flights?",
                answer:
                    "Set fare alerts, be flexible with airports, and consider flying midweek. Booking directly with the airline after checking price comparison sites can also surface deals.",
            },
        ],
        "Travel Disruption": [
            {
                question: "What are my rights if my flight is cancelled?",
                answer:
                    "Under EU261 or equivalent regulations, you are entitled to re-routing or a full refund. Compensation of €250–€600 may apply depending on the route and delay length.",
            },
            {
                question: "My flight is delayed — what should I do?",
                answer:
                    "Stay at the gate and monitor updates. For delays over 2 hours, the airline must provide meals and refreshments. For overnight delays, hotel accommodation must be arranged.",
            },
        ],
        Insurance: [
            {
                question: "Does travel insurance cover flight cancellations?",
                answer:
                    "Yes, most comprehensive travel insurance policies cover cancellation costs if the cancellation was caused by the airline. Cover for personal cancellations varies by policy.",
            },
        ],
        "General Travel Enquiries": [
            {
                question: "Do I need a visa for my destination?",
                answer:
                    "Visa requirements depend on your nationality and destination. Check the official government travel website or embassy of your destination country well in advance.",
            },
        ],
        "Technical Support": [
            {
                question: "I can't check in online for my flight.",
                answer:
                    "Ensure you're within the check-in window (usually 24–48 hours before departure). Try a different browser or use the airline's app. Contact support if it still fails.",
            },
        ],
        "Payments & Fees": [
            {
                question: "Why was I charged more than the displayed price?",
                answer:
                    "The final price includes taxes, fees, and any optional extras you selected (like baggage or seat upgrades). All charges are shown before you confirm.",
            },
        ],
        "Price Comparison": [
            {
                question: "How does the flight price comparison work?",
                answer:
                    "We search across multiple airlines and booking agents in real time to show you the best available fares for your route and dates.",
            },
            {
                question: "Why does the price change when I try to book?",
                answer:
                    "Flight prices are dynamic and can change within seconds. If the fare changes before payment is confirmed, you'll be shown the updated price.",
            },
        ],
    },
};