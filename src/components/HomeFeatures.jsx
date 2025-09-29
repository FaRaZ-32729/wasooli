import React from "react";
import { DiHtml5Connectivity } from "react-icons/di";
import { PiMapPinAreaFill } from "react-icons/pi";
import { TfiLayoutMediaLeft } from "react-icons/tfi";
import { FaUsersLine } from "react-icons/fa6";
import { FaUserCog } from "react-icons/fa";
import { FaRegCircleUser } from "react-icons/fa6";

const features = [
    {
        id: 1,
        icon: <DiHtml5Connectivity size={50} className="text-blue-600" />,
        heading: "Zalpro & DMA Radius Connectivity",
        para: "Easily manage flats and houses by dividing them into streets, blocks, and floors, helping with resident tracking, maintenance, and targeted communication.",
    },
    {
        id: 2,
        icon: <PiMapPinAreaFill size={50} className="text-blue-600" />,
        heading: "Area Management",
        para: "Track and manage monthly maintenance and parking fees, send reminders, and ensure timely payments from all residents and members.",
    },
    {
        id: 3,
        icon: <TfiLayoutMediaLeft size={50} className="text-blue-600" />,
        heading: "Media Management",
        para: "Efficiently organize units by marking them as commercial or residential, allowing for customized rules, charges, and communication.",
    },
    {
        id: 4,
        icon: <FaUsersLine size={50} className="text-blue-600" />,
        heading: "User Profile",
        para: "Maintain complete records of all members, including contact info, unit details, payment status, and communication history.",
    },
    {
        id: 5,
        icon: <FaUserCog size={50} className="text-blue-600" />,
        heading: "User Collection",
        para: "Monitor and follow up with promised or interested clients, keep notes, and ensure smooth onboarding into the society or flats.",
    },
    {
        id: 6,
        icon: <FaRegCircleUser size={50} className="text-blue-600" />,
        heading: "Sub Dealers Profile",
        para: "Allow residents to submit complaints, track their resolution status, and ensure timely responses from the management team.",
    },
];

const HomeFeatures = () => {
    return (
        <section>
            <div className="max-w-[1400px] mx-auto px-10 py-20">
                {/* title */}
                <div className="w-fit mx-auto mb-12">
                    <h2 className="md:text-3xl text-xl font-bold text-center">
                        Everything Your ISP Business Needs — All in One Platform
                    </h2>
                </div>

                {/* features cards */}
                <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-10">
                    {features.map((feature) => (
                        <div
                            key={feature.id}
                            className="flex flex-col items-center text-center p-6"
                        >
                            {/* icon */}
                            <div className="mb-4">{feature.icon}</div>
                            {/* heading */}
                            <h3 className="text-lg font-semibold mb-2">{feature.heading}</h3>
                            {/* paragraph */}
                            <p className="text-gray-600">{feature.para}</p>
                        </div>
                    ))}
                </div>
                {/* {button} */}
                <div className="text-center mt-12">
                    <button className="px-8 py-3 text-white font-semibold rounded-lg shadow-lg 
    bg-gradient-to-r from-blue-600 to-blue-400 hover:from-blue-700 hover:to-blue-500 transition">
                        View All Features
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HomeFeatures;
