import React, { useState } from "react";
import { Link } from "@inertiajs/inertia-react";
import Sidebar from "@/Components/Sidebar";
import NavLink from "@/Components/NavLink";
import Navbar from "@/Components/Navbar";
import { FaInstagram, FaTelegram } from "react-icons/fa";

export default function Authenticated({ auth, header, children }) {
    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />

            <section className="flex md:flex-row flex-col gap-8 max-w-5xl pt-20 md:pt-28 pb-14 px-5 mx-auto">
                <div className="w-full md:w-1/3">
                    <Sidebar>
                        <NavLink />
                    </Sidebar>
                </div>
                <div className="flex gap-5 flex-col w-full md:w-2/3">
                    {children}
                </div>
            </section>

            <footer
                className="bg-red-900 text-white"
                style={{
                    background: "url(images/bg.jpg)",
                    backgroundSize: "cover",
                }}
            >
                <div className="flex gap-3 flex-col max-w-5xl py-6 px-5 mx-auto">
                    <span className="text-sm">
                        Website ini dikelola oleh Tim Informasi STA18.
                    </span>
                    <div className="flex flex-col sm:flex-row gap-2 text-sm font-bold items-center w-full overflow-hidden">
                        <a
                            className="flex items-center flex-shrink-0"
                            href="https://tg.me/sta18pknstan"
                            target="_blank"
                        >
                            <FaTelegram className="mr-1" /> Portal Informasi STA
                            18
                        </a>
                        <a
                            className="flex items-center flex-shrink-0"
                            href="https://instagram.com/sta18pknstan"
                            target="_blank"
                        >
                            <FaInstagram className="mr-1" /> STA 18
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
