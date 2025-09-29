import React from 'react';

const SubBannerContent = ({ heading, subHeading, para }) => {
    return (
        <div className="flex flex-col items-center justify-center text-center px-6 py-10">
            <h2 className="text-3xl font-bold text-blue-700 mb-3">{heading}</h2>
            <h3 className="text-xl font-semibold text-blue-600 mb-4">
                {subHeading}
            </h3>
            <p className="text-gray-700 max-w-2xl">
                {para}
            </p>
        </div>
    );
};

export default SubBannerContent;
