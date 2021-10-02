import React from "react";
import { Link, usePage } from "@inertiajs/inertia-react";
import {
    FaHome,
    FaInfoCircle,
    FaList,
    FaPager,
    FaSignal,
} from "react-icons/fa";
import ApplicationLogo from "./ApplicationLogo";
import clsx from "clsx";

export default function BottomNavbar() {
    const { auth } = usePage().props;

    return (
        <nav className="flex md:hidden border-t border-gray-200 bg-white min-w-full text-gray-700 fixed bottom-0 rounded-t-2xl shadow-lg z-50">
            <div className="max-w-5xl px-5 mx-auto grid gap-3 grid-cols-5">
                <Link href={route("dashboard")}>
                    <div
                        className={clsx(
                            "flex flex-col gap-1 items-center justify-center p-3",
                            route().current("dashboard") && "text-red-900"
                        )}
                    >
                        <FaHome className="text-xl" />
                        <span className="text-xs">Beranda</span>
                    </div>
                </Link>

                <Link href={route("user_gpa")}>
                    <div
                        className={clsx(
                            "flex flex-col gap-1 items-center justify-center p-3",
                            route().current("user_gpa") && "text-red-900"
                        )}
                    >
                        <FaList className="text-xl" />
                        <span className="text-xs">Nilai</span>
                    </div>
                </Link>

                <Link href={route("info")}>
                    <div
                        className={clsx(
                            "flex flex-col gap-1 items-center justify-center p-3",
                            route().current("info") && "text-red-900"
                        )}
                    >
                        <FaInfoCircle className="text-xl" />
                        <span className="text-xs">Informasi</span>
                    </div>
                </Link>

                <Link href={route("ranking")}>
                    <div
                        className={clsx(
                            "flex flex-col gap-1 items-center justify-center p-3",
                            route().current("ranking") && "text-red-900"
                        )}
                    >
                        <FaSignal className="text-xl" />
                        <span className="text-xs">Peringkat</span>
                    </div>
                </Link>

                <Link href={route("simulation")}>
                    <div
                        className={clsx(
                            "flex flex-col gap-1 items-center justify-center p-3",
                            route().current("simulation") && "text-red-900"
                        )}
                    >
                        <FaPager className="text-xl" />
                        <span className="text-xs">Simulasi</span>
                    </div>
                </Link>
            </div>
        </nav>
    );
}
