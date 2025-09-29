import React from 'react';

const FeatureCards = ({ features }) => {
    return (
        <div className="max-w-[1200px] mx-auto px-6 py-12 text-center">
            {/* Main Heading */}
            <h2 className="text-3xl font-bold text-blue-700 mb-10">
                Key Features
            </h2>

            {/* Cards */}
            <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-8">
                {features.map((item) => (
                    <div
                        key={item.id}
                        className="bg-white shadow-md rounded-lg p-6 flex flex-col items-center justify-center text-center hover:shadow-xl transition"
                    >
                        {/* Icon */}
                        <div className="text-5xl text-blue-600 mb-4">
                            {item.icon}
                        </div>

                        {/* Heading */}
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">
                            {item.heading}
                        </h3>

                        {/* Paragraph */}
                        <p className="text-gray-600 text-sm">{item.para}</p>
                    </div>
                ))}
            </div>

            {/* Button */}
            <div className="mt-10">
                <button className="bg-gradient-to-r from-blue-400 to-blue-700 text-white font-semibold px-6 py-3 rounded-lg shadow-lg hover:opacity-90 transition">
                    Request a Demo
                </button>
            </div>
        </div>
    );
};

export default FeatureCards;
