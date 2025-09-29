import React, { useEffect, useState } from 'react';
import { RiMenuFill } from "react-icons/ri";
import { BiMenuAltRight } from "react-icons/bi";
import { NavLink } from 'react-router';
import { FaFacebook, FaInstagram, FaYoutube, FaLinkedin } from 'react-icons/fa';

const FeatureNav = () => {
    const [showMenu, setShowMenu] = useState(false);
    const [isScroll, setIsScroll] = useState(false);
    const [showFeaturesDropdown, setShowFeaturesDropdown] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScroll(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMenu = () => setShowMenu(!showMenu);
    const toggleFeaturesDropdown = () => setShowFeaturesDropdown(!showFeaturesDropdown);

    return (
        <header className={`${isScroll && "shadow-lg"} fixed top-0 right-0 left-0 z-50`}>
            <nav className='bg-gradient-to-r from-blue-400 to-blue-700 max-w-[1400px] mx-auto px-10 md:h-[12vh] h-[10vh] items-center flex justify-between'>
                <a href="#" className='text-2xl font-bold text-white'>
                    <span className='text-white'>W</span>as<span className='text-white'>O</span>oli
                </a>

                {/* desktop menu */}
                <ul className='md:flex items-center gap-x-5 hidden'>
                    <li><NavLink to="/" className='font-semibold tracking-wider text-white hover:text-gray-200'>Home</NavLink></li>

                    {/* Features with dropdown */}
                    <li
                        className="relative"
                        onMouseEnter={() => setShowFeaturesDropdown(true)}
                        onMouseLeave={() => setShowFeaturesDropdown(false)}
                    >
                        <button
                            className='font-semibold tracking-wider text-white hover:text-gray-200 flex items-center gap-x-1'
                            aria-haspopup="true"
                            aria-expanded={showFeaturesDropdown ? "true" : "false"}
                            onClick={toggleFeaturesDropdown}
                        >
                            Features
                            <svg
                                className="w-4 h-4 ml-1 inline-block"
                                fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </button>

                        {/* Dropdown menu */}
                        {showFeaturesDropdown && (
                            <div className="absolute top-full left-0 mt-1 bg-white rounded-md shadow-lg w-[700px] p-6 flex gap-x-8 text-gray-700 z-50">
                                {/* Column 1 */}
                                <div>
                                    <h4 className="font-semibold mb-3 text-blue-700">Web & Mobile App Suite</h4>
                                    <ul className="space-y-2">
                                        <li><NavLink to="/admin-app" className="hover:text-blue-500">Admin App</NavLink></li>
                                        <li><a href="#" className="hover:text-blue-500">User/Subscriber App</a></li>
                                        <li><a href="#" className="hover:text-blue-500">Sub Dealer App</a></li>
                                        <li><a href="#" className="hover:text-blue-500">Recovery Officer App</a></li>
                                        <li><a href="#" className="hover:text-blue-500">Maintenance Officer App</a></li>
                                        <li><a href="#" className="hover:text-blue-500">Accountant App</a></li>
                                    </ul>
                                </div>

                                {/* Column 2 */}
                                <div>
                                    <h4 className="font-semibold mb-3 text-blue-700">Advanced Features</h4>
                                    <ul className="space-y-2 max-w-[200px]">
                                        <li><a href="#" className="hover:text-blue-500">Zalpro & DMA Radius Connectivity</a></li>
                                        <li><a href="#" className="hover:text-blue-500">Area Management</a></li>
                                        <li><a href="#" className="hover:text-blue-500">Media & Splitter Management</a></li>
                                        <li><a href="#" className="hover:text-blue-500">User/Subscriber Profile</a></li>
                                        <li><a href="#" className="hover:text-blue-500">User/Subscriber Collection</a></li>
                                        <li><a href="#" className="hover:text-blue-500">Sub Dealers Profile</a></li>
                                        <li><a href="#" className="hover:text-blue-500">Sub Dealers Collection</a></li>
                                        <li><a href="#" className="hover:text-blue-500">Corporate Subscriber Management</a></li>
                                        <li><a href="#" className="hover:text-blue-500">Admin Collection System</a></li>
                                        <li><a href="#" className="hover:text-blue-500">New Inquiries</a></li>
                                        <li><a href="#" className="hover:text-blue-500">Recharge System</a></li>
                                        <li><a href="#" className="hover:text-blue-500">Complaint System</a></li>
                                    </ul>
                                </div>

                                {/* Column 3 */}
                                <div>
                                    <h4 className="font-semibold mb-3 text-blue-700">Add-ons</h4>
                                    <ul className="space-y-2 max-w-[200px]">
                                        <li><a href="#" className="hover:text-blue-500">Custom Alerts & Whatsapp Messages</a></li>
                                        <li><a href="#" className="hover:text-blue-500">Inventory</a></li>
                                        <li><a href="#" className="hover:text-blue-500">Point of Sale</a></li>
                                        <li><a href="#" className="hover:text-blue-500">Staff Attendance</a></li>
                                        <li><a href="#" className="hover:text-blue-500">HR Management</a></li>
                                        <li><a href="#" className="hover:text-blue-500">Advance & Loans</a></li>
                                        <li><a href="#" className="hover:text-blue-500">POP System</a></li>
                                        <li><a href="#" className="hover:text-blue-500">System Logs</a></li>
                                        <li><a href="#" className="hover:text-blue-500">Premium Reports</a></li>
                                        <li><a href="#" className="hover:text-blue-500">User Rights</a></li>
                                        <li><a href="#" className="hover:text-blue-500">System Configuration</a></li>
                                    </ul>
                                </div>
                            </div>
                        )}
                    </li>

                    <li><NavLink to="/request" className='font-semibold tracking-wider text-white hover:text-gray-200'>Request A Demo</NavLink></li>
                    <li><NavLink to="/pakages" className='font-semibold tracking-wider text-white hover:text-gray-200'>Pakages</NavLink></li>
                    <li><NavLink to="/story" className='font-semibold tracking-wider text-white hover:text-gray-200'>Our Story</NavLink></li>
                    <li><a href="#contact" className='font-semibold tracking-wider text-white hover:text-gray-200'>Contact Us</a></li>
                    <li><a href="#" className='font-semibold tracking-wider text-white hover:text-gray-200'>Blogs</a></li>
                    <li><a href="#" className='font-semibold tracking-wider text-white hover:text-gray-200'>FAQs</a></li>
                </ul>

                <div className='flex gap-x-5 items-center'>
                    {/* Social Media Icons */}
                    <div className='hidden md:flex gap-x-4'>
                        <a href="#" className='text-white hover:text-gray-200 text-xl'>
                            <FaFacebook />
                        </a>
                        <a href="#" className='text-white hover:text-gray-200 text-xl'>
                            <FaInstagram />
                        </a>
                        <a href="#" className='text-white hover:text-gray-200 text-xl'>
                            <FaYoutube />
                        </a>
                        <a href="#" className='text-white hover:text-gray-200 text-xl'>
                            <FaLinkedin />
                        </a>
                    </div>

                    <a href="#" className='text-2xl md:hidden text-white' onClick={toggleMenu}>
                        {showMenu ? <BiMenuAltRight /> : <RiMenuFill />}
                    </a>
                </div>

                {/* mobile menu */}
                <ul className={`flex flex-col gap-y-12 bg-blue-700/40 backdrop-blur-xl p-10 items-center shadow-xl md:hidden rounded-xl absolute top-0 left-0 h-screen overflow-y-auto transition-all duration-500 ${showMenu ? "translate-x-0" : "-translate-x-full"
                    }`}>
                    <li><a href="#" className='font-semibold tracking-wider text-white'>Home</a></li>
                    <li>
                        <button
                            className="font-semibold tracking-wider text-white flex items-center gap-x-1"
                            onClick={toggleFeaturesDropdown}
                            aria-haspopup="true"
                            aria-expanded={showFeaturesDropdown ? "true" : "false"}
                        >
                            Features
                            <svg
                                className="w-4 h-4 ml-1 inline-block"
                                fill="none" stroke="currentColor" strokeWidth="2"
                                viewBox="0 0 24 24"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"></path>
                            </svg>
                        </button>

                        {/* Mobile Dropdown */}
                        {showFeaturesDropdown && (
                            <div className="mt-4 bg-white p-4 rounded-md shadow-md text-gray-700 overflow-y-auto">
                                <div className="flex flex-col gap-y-6">
                                    <div>
                                        <h4 className="font-semibold mb-2 text-blue-700">Web & Mobile App Suite</h4>
                                        <ul className="space-y-1">
                                            <li><a href="#" className="hover:text-blue-500">Admin App</a></li>
                                            <li><a href="#" className="hover:text-blue-500">User/Subscriber App</a></li>
                                            <li><a href="#" className="hover:text-blue-500">Sub Dealer App</a></li>
                                            <li><a href="#" className="hover:text-blue-500">Recovery Officer App</a></li>
                                            <li><a href="#" className="hover:text-blue-500">Maintenance Officer App</a></li>
                                            <li><a href="#" className="hover:text-blue-500">Accountant App</a></li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold mb-2 text-blue-700">Advanced Features</h4>
                                        <ul className="space-y-1">
                                            <li><a href="#" className="hover:text-blue-500">Zalpro & DMA Radius Connectivity</a></li>
                                            <li><a href="#" className="hover:text-blue-500">Area Management</a></li>
                                            <li><a href="#" className="hover:text-blue-500">Media & Splitter Management</a></li>
                                            <li><a href="#" className="hover:text-blue-500">User/Subscriber Profile</a></li>
                                            <li><a href="#" className="hover:text-blue-500">User/Subscriber Collection</a></li>
                                            <li><a href="#" className="hover:text-blue-500">Sub Dealers Profile</a></li>
                                            <li><a href="#" className="hover:text-blue-500">Sub Dealers Collection</a></li>
                                            <li><a href="#" className="hover:text-blue-500">Corporate Subscriber Management</a></li>
                                            <li><a href="#" className="hover:text-blue-500">Admin Collection System</a></li>
                                            <li><a href="#" className="hover:text-blue-500">New Inquiries</a></li>
                                            <li><a href="#" className="hover:text-blue-500">Recharge System</a></li>
                                            <li><a href="#" className="hover:text-blue-500">Complaint System</a></li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold mb-2 text-blue-700">Add-ons</h4>
                                        <ul className="space-y-1">
                                            <li><a href="#" className="hover:text-blue-500">Custom Alerts & Whatsapp Messages</a></li>
                                            <li><a href="#" className="hover:text-blue-500">Inventory</a></li>
                                            <li><a href="#" className="hover:text-blue-500">Point of Sale</a></li>
                                            <li><a href="#" className="hover:text-blue-500">Staff Attendance</a></li>
                                            <li><a href="#" className="hover:text-blue-500">HR Management</a></li>
                                            <li><a href="#" className="hover:text-blue-500">Advance & Loans</a></li>
                                            <li><a href="#" className="hover:text-blue-500">POP System</a></li>
                                            <li><a href="#" className="hover:text-blue-500">System Logs</a></li>
                                            <li><a href="#" className="hover:text-blue-500">Premium Reports</a></li>
                                            <li><a href="#" className="hover:text-blue-500">User Rights</a></li>
                                            <li><a href="#" className="hover:text-blue-500">System Configuration</a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        )}
                    </li>
                    <li><a href="#" className='font-semibold tracking-wider text-white hover:text-gray-200'>Request A Demo</a></li>
                    <li><a href="#" className='font-semibold tracking-wider text-white hover:text-gray-200'>Pakages</a></li>
                    <li><a href="#" className='font-semibold tracking-wider text-white hover:text-gray-200'>Our Story</a></li>
                    <li><a href="#" className='font-semibold tracking-wider text-white hover:text-gray-200'>Contact Us</a></li>
                    <li><a href="#" className='font-semibold tracking-wider text-white hover:text-gray-200'>Blogs</a></li>
                    <li><a href="#" className='font-semibold tracking-wider text-white hover:text-gray-200'>FAQs</a></li>

                    {/* Social Media Icons for Mobile */}
                    <div className='flex gap-x-6 mt-4'>
                        <a href="#" className='text-white hover:text-gray-200 text-2xl'>
                            <FaFacebook />
                        </a>
                        <a href="#" className='text-white hover:text-gray-200 text-2xl'>
                            <FaInstagram />
                        </a>
                        <a href="#" className='text-white hover:text-gray-200 text-2xl'>
                            <FaYoutube />
                        </a>
                        <a href="#" className='text-white hover:text-gray-200 text-2xl'>
                            <FaLinkedin />
                        </a>
                    </div>
                </ul>
            </nav>
        </header>
    );
};

export default FeatureNav;