import React from 'react';
import { FaAngleDoubleRight } from "react-icons/fa";
import banner from "../../assets/feature.jpg"

const FeatureBanner = ({ comp }) => {
    return (
        <div className="relative h-[350px] flex flex-col items-center justify-center text-white overflow-hidden">
            {/* Background Image */}
            <img
                src={banner}
                alt="Banner Background"
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50"></div>

            {/* Content */}
            <div className="relative z-10 text-center">
                <h1 className="text-4xl font-bold mb-3">Feature</h1>

                {/* Breadcrumb */}
                <div className="flex items-center justify-center text-sm font-medium">
                    <span className="hover:underline cursor-pointer">Home</span>
                    <FaAngleDoubleRight className='mx-2' />
                    <span className="text-blue-300">{comp}</span>
                </div>
            </div>
        </div>
    );
};

export default FeatureBanner;
