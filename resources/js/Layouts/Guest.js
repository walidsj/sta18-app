import React from "react";
import ApplicationLogo from "@/Components/ApplicationLogo";
import { Link } from "@inertiajs/inertia-react";
import { FaTelegram, FaInstagram } from "react-icons/fa";

export default function Guest({ children }) {
    return (
        <div
            className="min-h-screen bg-red-900 flex flex-col sm:justify-center items-center py-6"
            style={{
                background: "url(images/bg.jpg)",
                backgroundSize: "cover",
            }}
        >
            <div>
                <Link href="/">
                    <ApplicationLogo className="w-20 h-20 fill-current text-white" />
                </Link>
            </div>

            <div className="w-full sm:max-w-md mt-6 px-6 py-4 bg-white shadow-xl overflow-hidden sm:rounded-xl">
                {children}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 text-sm font-bold text-white items-center justify-center w-full sm:max-w-md mt-3 px-6 py-4 overflow-hidden">
                <a
                    className="flex items-center"
                    href="https://tg.me/sta18pknstan"
                    target="_blank"
                >
                    <FaTelegram className="mr-1" /> Portal Informasi STA 18
                </a>
                <a
                    className="flex items-center"
                    href="https://instagram.com/sta18pknstan"
                    target="_blank"
                >
                    <FaInstagram className="mr-1" /> STA 18
                </a>
            </div>
        </div>
    );
}
