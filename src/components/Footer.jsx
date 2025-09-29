import React from "react";
import { IoMdHome } from "react-icons/io";
import { FaPhoneAlt } from "react-icons/fa";
import { MdFeaturedPlayList } from "react-icons/md";
import { MdEmojiNature } from "react-icons/md";
import { MdHistoryEdu } from "react-icons/md";
import { FaFacebookF } from "react-icons/fa";
import { FaSquareInstagram } from "react-icons/fa6";
import person from "../assets/footer.png"


const Footer = () => {
    return (
        <footer id="contact" className="bg-gradient-to-r from-blue-700 to-blue-400 text-white py-16">
            <div className="max-w-[1400px] mx-auto px-10 grid md:grid-cols-3 gap-12">
                {/* Left form*/}
                <div>
                    <h3 className="text-2xl font-bold mb-6">Contact Us</h3>
                    <form className="flex flex-col space-y-4">
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="px-4 py-3 bg-white rounded-md text-black focus:outline-none"
                        />
                        <input
                            type="email"
                            placeholder="Your Email"
                            className="px-4 py-3 bg-white rounded-md text-black focus:outline-none"
                        />
                        <input
                            type="text"
                            placeholder="Subject"
                            className="px-4 py-3 bg-white rounded-md text-black focus:outline-none"
                        />
                        <textarea
                            rows="4"
                            placeholder="Your Message"
                            className="px-4 py-3 bg-white rounded-md text-black focus:outline-none"
                        ></textarea>
                        <button
                            type="submit"
                            className="bg-white text-blue-700 font-semibold py-3 rounded-md hover:bg-gray-100 transition"
                        >
                            Send Message
                        </button>
                    </form>
                </div>

                {/* mid links */}
                <div className="flex flex-col justify-center items-start">
                    <h3 className="text-2xl font-bold mb-6">Wasooli</h3>
                    <ul className="space-y-3 text-lg items-start">
                        <li className="flex gap-2  items-center">
                            <IoMdHome />
                            <a href="#" className="hover:underline">
                                Home
                            </a>
                        </li>
                        <li className="flex gap-2  items-center">
                            <FaPhoneAlt className="h-4" />
                            <a href="#" className="hover:underline">
                                03156756389
                            </a>
                        </li>
                        <li className="flex gap-2 items-center">
                            <MdFeaturedPlayList />
                            <a href="#" className="hover:underline">
                                Features
                            </a>
                        </li>
                        <li className="flex gap-2 items-center">
                            <MdEmojiNature />
                            <a href="#" className="hover:underline">
                                Request a demo
                            </a>
                        </li>
                        <li className="flex gap-2 items-center">
                            <MdHistoryEdu />
                            <a href="#" className="hover:underline">
                                Our story
                            </a>
                        </li>
                        <li className="flex gap-2 items-center">
                            <FaFacebookF />
                            <a href="#" className="hover:underline">
                                Facebook
                            </a>
                        </li>
                        <li className="flex gap-2 items-center">
                            <FaSquareInstagram />
                            <a href="#" className="hover:underline">
                                Instagram
                            </a>
                        </li>
                    </ul>
                </div>

                {/* right Image */}
                <div className="flex justify-center items-center">
                    <img
                        src={person}
                        alt="Footer Logo"
                        className="w-90 h-auto object-contain"
                    />
                </div>
            </div>
        </footer>
    );
};

export default Footer;
