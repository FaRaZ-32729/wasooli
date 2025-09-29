import React from 'react';
import requestimg from "../assets/request.png"

const RequestContent = () => {
    return (
        <section className="max-w-[1400px] mx-auto px-10 py-20 mt-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Left Column - Form */}
                <div className="bg-white shadow-lg rounded-lg p-8">
                    <h2 className="text-2xl font-bold text-blue-700 mb-6">Request a Demo</h2>
                    <form className="space-y-4">
                        {/* Name */}
                        <input
                            type="text"
                            placeholder="Name"
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {/* Company Name */}
                        <input
                            type="text"
                            placeholder="Company Name"
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {/* Contact 1 */}
                        <input
                            type="text"
                            placeholder="Contact 1"
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {/* Contact 2 */}
                        <input
                            type="text"
                            placeholder="Contact 2"
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {/* No of Users and Subscribers */}
                        <input
                            type="text"
                            placeholder="No of Users and Subscribers"
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {/* City */}
                        <input
                            type="text"
                            placeholder="City"
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className="w-full bg-gradient-to-r from-blue-400 to-blue-700 text-white font-semibold py-2 rounded-lg shadow-lg hover:opacity-90 transition"
                        >
                            Submit
                        </button>
                    </form>
                </div>

                {/* Right Column - Image */}
                <div className="flex justify-center">
                    <img
                        src={requestimg}
                        alt="Request Demo"
                        className="rounded-lg shadow-lg"
                    />
                </div>
            </div>
        </section>
    );
};

export default RequestContent;
