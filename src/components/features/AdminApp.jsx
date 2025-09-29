import React from 'react'
import FeatureNav from './FeaturesNav'
import FeatureBanner from './FeatureBanner'
import SubBannerContent from './SubBannerContent'
import { FaWifi, FaUsers, FaChartLine } from "react-icons/fa";
import FeatureCards from './FeatureCards';
import SubCardContent from './SubCardContent';
import Footer from '../Footer';

const AdminApp = () => {
    return (
        <>
            <FeatureNav />
            <FeatureBanner comp="Admin App" />
            <SubBannerContent heading="WasooliPK Admin App" subHeading="Take Full Control of Your Business — Smart, Secure & On-the-Go!" para="The WasooliPK Admin App is a complete mobile solution built for businesses that rely on recurring collections, such as Internet Service Providers (ISPs), water delivery services, cable operators, and maintenance providers. Designed for owners and managers, the app provides centralized control over clients, collections, staff activity, and billing—all from your smartphone.
" />
            <FeatureCards features={featuresData} />
            <SubCardContent heading="Why Choose WasooliPK Admin App?" para="WasooliPK Admin App is a purpose-built solution for recurring collection businesses, especially for ISPs (Internet Service Providers), offering real-time visibility, secure access, and complete operational control through a user-friendly mobile interface. Designed to eliminate manual tracking, it enables business owners to manage clients, monitor staff activity, and process payments with greater speed and accuracy. Backed by Logics Labs, a trusted name in business software, WasooliPK ensures reliable performance, fewer errors, and smarter decision-making—all from the palm of your hand.
" />
            <Footer />
        </>
    )
}

export default AdminApp





const featuresData = [
    {
        id: 1,
        icon: <FaWifi />,
        heading: "Fast Connectivity",
        para: "Seamless internet experience with advanced technology.",
    },
    {
        id: 2,
        icon: <FaUsers />,
        heading: "User Management",
        para: "Easily manage subscribers and user profiles.",
    },
    {
        id: 3,
        icon: <FaChartLine />,
        heading: "Analytics",
        para: "Detailed insights to grow and optimize your services.",
    },
    {
        id: 4,
        icon: <FaWifi />,
        heading: "Fast Connectivity",
        para: "Seamless internet experience with advanced technology.",
    },
    {
        id: 5,
        icon: <FaUsers />,
        heading: "User Management",
        para: "Easily manage subscribers and user profiles.",
    },
    {
        id: 6,
        icon: <FaChartLine />,
        heading: "Analytics",
        para: "Detailed insights to grow and optimize your services.",
    },
];

