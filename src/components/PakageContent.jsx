import React, { useState } from 'react';
import { FaCheck, FaTimes } from "react-icons/fa";

const PakageContent = () => {
    const [billingCycle, setBillingCycle] = useState("monthly");

    // Pricing data
    const plans = {
        monthly: [
            { name: "Basic", desc: "Suitable for Starters", price: 1500 },
            { name: "Standard", desc: "Suitable for Freelancers", price: 3000 },
            { name: "Premium", desc: "Suitable for Business", price: 4500 },
        ],
        yearly: [
            { name: "Basic", desc: "Suitable for Starters", price: 15000 },
            { name: "Standard", desc: "Suitable for Freelancers", price: 30000 },
            { name: "Premium", desc: "Suitable for Business", price: 45000 },
        ]
    };

    // Popular plans (1 monthly + 1 yearly)
    const popularPlans = [
        { ...plans.monthly[1], cycle: "monthly" }, // Standard Monthly
        { ...plans.yearly[2], cycle: "yearly" }   // Premium Yearly
    ];

    // Select data based on active tab
    const activePlans =
        billingCycle === "popular" ? popularPlans : plans[billingCycle];

    return (
        <section className="max-w-[1400px] mx-auto px-6 md:px-10 py-20">
            {/* Heading */}
            <div className="flex flex-col items-center justify-center text-center px-6 py-6">
                <h2 className="text-3xl font-bold text-blue-700 mb-3">Our Pricing Plan</h2>
                <h3 className="text-xl font-semibold text-blue-600 mb-6">
                    Choose the plan that fits your business needs
                </h3>

                {/* Toggle Buttons */}
                <div className="flex gap-4 mb-10">
                    <button
                        onClick={() => setBillingCycle("monthly")}
                        className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${billingCycle === "monthly"
                                ? "bg-blue-600 text-white shadow-md"
                                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                            }`}
                    >
                        Monthly
                    </button>
                    <button
                        onClick={() => setBillingCycle("yearly")}
                        className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${billingCycle === "yearly"
                                ? "bg-blue-600 text-white shadow-md"
                                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                            }`}
                    >
                        Yearly
                    </button>
                    <button
                        onClick={() => setBillingCycle("popular")}
                        className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${billingCycle === "popular"
                                ? "bg-blue-600 text-white shadow-md"
                                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                            }`}
                    >
                        Popular
                    </button>
                </div>
            </div>

            {/* Pricing Table */}
            <div className="overflow-x-auto">
                <div className={`grid gap-6 ${billingCycle === "popular" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1 md:grid-cols-3"}`}>
                    {activePlans.map((plan, index) => (
                        <div
                            key={index}
                            className="rounded-xl shadow-lg bg-white hover:shadow-2xl transition-all duration-300"
                        >
                            <div className="bg-gradient-to-r from-blue-700 to-blue-500 text-white p-4 rounded-t-lg mb-4 flex justify-between items-center">
                                <div>
                                    <h3 className="text-xl font-bold">{plan.name}</h3>
                                    <p className="text-sm">{plan.desc}</p>
                                </div>
                                {billingCycle === "popular" && (
                                    <span className="bg-yellow-400 text-black text-xs font-semibold px-2 py-1 rounded">
                                        {plan.cycle === "monthly" ? "Monthly" : "Yearly"}
                                    </span>
                                )}
                            </div>
                            <div className="p-6">
                                <h4 className="text-2xl font-semibold text-gray-800">
                                    PKR {plan.price}
                                </h4>
                                <p className="text-sm text-gray-500 mb-6">
                                    {billingCycle === "monthly"
                                        ? "Per Month"
                                        : billingCycle === "yearly"
                                            ? "Per Year"
                                            : plan.cycle === "monthly"
                                                ? "Per Month"
                                                : "Per Year"}
                                </p>

                                {/* Features List */}
                                <ul className="space-y-3 max-h-[220px] overflow-y-auto pr-2 custom-scrollbar">
                                    <li><FaCheck className="text-green-600 inline-block" /> Unlimited Access</li>
                                    <li><FaCheck className="text-green-600 inline-block" /> Customer Support</li>
                                    <li><FaCheck className="text-green-600 inline-block" /> Data Analytics</li>
                                    <li>{plan.name === "Basic"
                                        ? <><FaTimes className="text-red-600 inline-block" /> Cloud Storage</>
                                        : <><FaCheck className="text-green-600 inline-block" /> Cloud Storage</>}
                                    </li>
                                    <li>{plan.name === "Premium"
                                        ? <><FaCheck className="text-green-600 inline-block" /> Custom Reports</>
                                        : <><FaTimes className="text-red-600 inline-block" /> Custom Reports</>}
                                    </li>
                                    <li><FaTimes className="text-red-600 inline-block" /> Multi-user Support</li>
                                    <li><FaTimes className="text-red-600 inline-block" /> Advanced Security</li>
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Custom Scrollbar Style */}
            <style>{`
                .custom-scrollbar::-webkit-scrollbar {
                    width: 6px;
                }
                .custom-scrollbar::-webkit-scrollbar-track {
                    background: #e5e7eb;
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb {
                    background: linear-gradient(to bottom, #3b82f6, #1d4ed8);
                    border-radius: 10px;
                }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover {
                    background: linear-gradient(to bottom, #2563eb, #1e40af);
                }
            `}</style>
        </section>
    );
};

export default PakageContent;
