import React from "react";
import { Link, usePage } from "@inertiajs/inertia-react";
import { FaEnvelope, FaSignOutAlt } from "react-icons/fa";
import ApplicationLogo from "./ApplicationLogo";

export default function Navbar() {
    const { auth } = usePage().props;

    return (
        <nav
            className="bg-red-900 min-w-full fixed text-white rounded-b-2xl py-4 shadow-lg z-50"
            style={{
                background: "url('/images/bg.jpg')",
                backgroundSize: "cover",
            }}
        >
            <div className="max-w-5xl px-5 mx-auto flex flex-row justify-between items-center">
                <Link href={route("dashboard")} className="flex items-center">
                    <ApplicationLogo className="fill-current text-white w-10 h-10 rounded-full" />
                    <div>
                        <h1 className="text-xl font-serif font-extrabold">
                            STA '18
                        </h1>
                        <h2 className="text-xs">STAN Tahun Angkatan 2018</h2>
                    </div>
                </Link>
                <div className="flex gap-3 items-center">
                    <Link
                        href={route("message")}
                        className="flex justify-center items-center w-8 h-8 rounded-full"
                    >
                        <FaEnvelope className="text-xl" />
                    </Link>
                    <Link href={route("profile")}>
                        <img
                            src={`https://ui-avatars.com/api/?name=${auth.user.name}&color=7F9CF5&background=EBF4FF`}
                            alt={auth.user.name}
                            className="object-cover w-8 h-8 rounded-full"
                        />
                    </Link>
                    <Link
                        href={route("logout")}
                        method="post"
                        as="button"
                        className="flex justify-center items-center w-8 h-8 rounded-full"
                    >
                        <FaSignOutAlt className="text-xl" />
                    </Link>
                </div>
            </div>
        </nav>
    );
}
