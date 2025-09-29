import React from 'react';
import person from "../assets/footer.png"

const StoryContent = () => {
    return (
        <section className="max-w-[1400px] mx-auto px-10 py-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                {/* Left Side Image */}
                <div className="flex justify-center">
                    <img
                        src={person}
                        alt="Logics Labs"
                        className="rounded-lg shadow-lg w-full max-w-md object-cover"
                    />
                </div>

                {/* Right Side Content */}
                <div>
                    <h2 className="text-3xl font-bold text-blue-700 mb-4">Logics Labs</h2>

                    <p className="text-gray-700 leading-relaxed mb-6">
                        Logics Lab is one of the leading IT and software company
                        in Karachi, Pakistan holding NTN 8232639-6. Our company
                        is committed to delivering the best-in-class IT products to
                        entire Pakistan to help our clients achieve their business
                        goals. We also provide the most cost-effective and state-of-the-art technologies,
                        solution & services to our esteemed
                        customers since 2016.
                    </p>

                    <h3 className="text-xl font-semibold text-blue-600 mb-4">Our Services</h3>

                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                        <li>Web Design & Development</li>
                        <li>Android/iOS Mobile Apps Design & Development</li>
                        <li>Application Design & Development</li>
                        <li>Desktop Based Software Solutions</li>
                        <li>Graphic Designing</li>
                        <li>Support Services</li>
                        <li>Digital Marketing</li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default StoryContent;
