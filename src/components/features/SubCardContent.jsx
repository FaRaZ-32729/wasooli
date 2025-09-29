import React from 'react';

const SubCardContent = ({ heading, para }) => {
    return (

        <div className="text-left max-w-[1200px] mx-auto px-6 py-12">
            <h3 className="text-blue-600 font-semibold text-lg mb-2">{heading}</h3>
            <p className="text-gray-700">{para}</p>
        </div>
    );
};

export default SubCardContent;
