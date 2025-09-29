import React from "react";
import hero from "../assets/hero.jpg";

const Hero = () => {
    return (
        <section
            className="relative min-h-screen flex items-center justify-center text-center px-6"
            style={{
                backgroundImage: `url(${hero})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* Overlay for better text readability */}
            <div className="absolute inset-0 bg-black/50"></div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl text-white">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                    Pakistan’s <span className="text-blue-500">#1 ISP Billing</span>{" "}
                    Software — Trusted by{" "}
                    <span className="text-blue-500">2,000+</span> Providers Nationwide
                </h1>

                <p className="mt-6 text-lg md:text-xl text-gray-200 leading-relaxed">
                    WasooliPK manages ISP business end-to-end — from area & splitter
                    management to user & sub-dealer collections, complaints, custom
                    alerts, recharge system — all accessible on mobile & web.
                </p>

                {/* Buttons */}
                <div className="mt-8 flex justify-center gap-4">
                    <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold text-white shadow-lg transition">
                        Watch
                    </button>
                    <button className="px-6 py-3 bg-white hover:bg-gray-200 rounded-lg font-semibold text-blue-600 shadow-lg transition">
                        Demo
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
