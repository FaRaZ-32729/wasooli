import React from 'react'
import { RiAdminFill } from "react-icons/ri";
import { FaUsersGear } from "react-icons/fa6";
import { FaPersonRays } from "react-icons/fa6";
import { BsPersonRaisedHand } from "react-icons/bs";

const Choice = () => {

    const rightSideValues = values.map(item => {
        return (
            <div className='flex items-center gap-7' >
                <div >
                    <span className=' flex justify-center items-center text-3xl text-white bg-gradient-to-b from-blue-400 to-blue-700 w-15 h-15 rounded-full'>{item.icon}</span>
                </div>
                <div className='' >
                    <h3 className='text-blue-700 text-2xl font-bold'>{item.title}</h3>
                    <h3 className='text-blue-500 text-xl font-bold'>{item.subTitle}</h3>
                    <p className='text-zinc-600 mt-2'>{item.para}</p>
                </div>
            </div>
        )
    });
    return (
        <div className='max-w-[1400px] mx-auto px-10 py-20'>
            {/* <Title highLight="Our" normal="Values" /> */}

            <div className="flex gap-15 md:gap-5 mt-15 md:flex-row flex-col">
                <div className='md:min-h-100 basis-2/5 flex flex-col justify-center' >
                    <div className='flex flex-col item-center gap-3'>
                        {/* {leftSideValues} */}
                        <h2 className='text-5xl text-blue-700 font-bold ' > What makes wasoolipk </h2>
                        <h3 className='text-3xl text-blue-700 font-bold '>a great choise</h3>
                        <p className='text-zinc-600' >WasooliPK is a powerful, all-in-one ISP billing software and management system designed specifically for Internet Service Providers and cable operators in Pakistan. Manage everything from billing and collections to customer complaints and network operations — all from a single, easy-to-use platform accessible via mobile and web.
                        </p>
                        <p className='text-zinc-600'>
                            This multi-functional solution helps union admins, staff, and members manage tasks like dues collection, complaint tracking, and internal communication — all in one place. In short, Maymar Wasooli is your digital union manager!
                        </p>
                    </div>
                </div>


                <div className='md:min-h-100 basis-3/5 gap-5 flex flex-col justify-between'>
                    {rightSideValues}
                </div>
            </div>
        </div>
    )
}

export default Choice


const values = [
    {
        id: 1,
        title: "Admin Application",
        subTitle: "Full Control Over Your Mobile",
        para: "The WasooliPK Admin App allows ISP owners and managers to efficiently handle customer anywhere",
        icon: < RiAdminFill />,
    },
    {
        id: 2,
        title: "User / Subscriber App",
        subTitle: "Stay Connected & In Control — Your Personal ISP Dashboard",
        para: "The WasooliPK Sub-Dealer App allows sub-dealers to view complete payment history",
        icon: <FaUsersGear />,
    },
    {
        id: 3,
        title: "Sub-Dealer App",
        subTitle: "Manage Payments & Complaints",
        para: "The WasooliPK Sub-Dealer App allows sub-dealers to view complete payment history including paid amounts and outstanding balances, and submit network",
        icon: <BsPersonRaisedHand />,
    },
    {
        id: 4,
        title: "Recovery Officer App",
        subTitle: "Faster Payment Recovery",
        para: "The WasooliPK Recovery Officer App is designed to collect payments with or without an internet connection.",
        icon: < FaPersonRays />,
    },
]
