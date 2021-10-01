import React from "react";
import { Link } from "@inertiajs/inertia-react";
import clsx from "clsx";
import { FaClipboardList, FaHome, FaPager, FaSignal } from "react-icons/fa";

export default function NavLink() {
    return (
        <ul>
            <li className="relative px-6 py-3">
                {route().current("dashboard") && (
                    <span
                        className="absolute inset-y-0 left-0 w-1 bg-red-800 dark:bg-red-500 rounded-tr-lg rounded-br-lg"
                        aria-hidden="true"
                    />
                )}
                <Link
                    href={route("dashboard")}
                    className={clsx(
                        "inline-flex items-center w-full font-semibold transition-colors duration-150 hover:text-gray-800 dark:hover:text-gray-200",
                        route().current("dashboard") &&
                            "text-red-800 dark:text-red-100"
                    )}
                >
                    <FaHome className="text-xl" />
                    <span className="ml-4">Beranda</span>
                </Link>
            </li>
            <li className="relative px-6 py-3">
                <Link
                    href={route("dashboard")}
                    className={clsx(
                        "inline-flex items-center w-full font-semibold transition-colors duration-150 hover:text-gray-800 dark:hover:text-gray-200",
                        route().current("dashboard") &&
                            "text-gray-800 dark:text-gray-100"
                    )}
                >
                    <FaClipboardList className="text-xl" />
                    <span className="ml-4">Nilaiku</span>
                </Link>
            </li>
            <li className="relative px-6 py-3">
                <Link
                    href={route("dashboard")}
                    className={clsx(
                        "inline-flex items-center w-full font-semibold transition-colors duration-150 hover:text-gray-800 dark:hover:text-gray-200",
                        route().current("dashboard") &&
                            "text-gray-800 dark:text-gray-100"
                    )}
                >
                    <FaSignal className="text-xl" />
                    <span className="ml-4">Pemeringkatan</span>
                </Link>
            </li>
            <li className="relative px-6 py-3">
                <Link
                    href={route("dashboard")}
                    className={clsx(
                        "inline-flex items-center w-full font-semibold transition-colors duration-150 hover:text-gray-800 dark:hover:text-gray-200",
                        route().current("dashboard") &&
                            "text-gray-800 dark:text-gray-100"
                    )}
                >
                    <FaPager className="text-xl" />
                    <span className="ml-4">Simulasi</span>
                </Link>
            </li>
        </ul>
    );
}
