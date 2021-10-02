import React from "react";
import { Link } from "@inertiajs/inertia-react";
import clsx from "clsx";
import {
    FaHome,
    FaInfoCircle,
    FaList,
    FaPager,
    FaSignal,
} from "react-icons/fa";

export default function NavLink() {
    return (
        <ul>
            <li className="relative px-6 py-3">
                {route().current("dashboard") && (
                    <span
                        className="absolute inset-y-0 left-0 w-2 bg-red-800 dark:bg-red-500 rounded-tr-lg rounded-br-lg"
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
                {route().current("user_gpa") && (
                    <span
                        className="absolute inset-y-0 left-0 w-2 bg-red-800 dark:bg-red-500 rounded-tr-lg rounded-br-lg"
                        aria-hidden="true"
                    />
                )}
                <Link
                    href={route("user_gpa")}
                    className={clsx(
                        "inline-flex items-center w-full font-semibold transition-colors duration-150 hover:text-gray-800 dark:hover:text-gray-200",
                        route().current("user_gpa") &&
                            "text-red-800 dark:text-red-100"
                    )}
                >
                    <FaList className="text-xl" />
                    <span className="ml-4">Nilai</span>
                </Link>
            </li>
            <li className="relative px-6 py-3">
                {route().current("info") && (
                    <span
                        className="absolute inset-y-0 left-0 w-2 bg-red-800 dark:bg-red-500 rounded-tr-lg rounded-br-lg"
                        aria-hidden="true"
                    />
                )}
                <Link
                    href={route("info")}
                    className={clsx(
                        "inline-flex items-center w-full font-semibold transition-colors duration-150 hover:text-gray-800 dark:hover:text-gray-200",
                        route().current("info") &&
                            "text-red-800 dark:text-red-100"
                    )}
                >
                    <FaInfoCircle className="text-xl" />
                    <span className="ml-4">Informasi</span>
                </Link>
            </li>
            <li className="relative px-6 py-3">
                {route().current("ranking") && (
                    <span
                        className="absolute inset-y-0 left-0 w-2 bg-red-800 dark:bg-red-500 rounded-tr-lg rounded-br-lg"
                        aria-hidden="true"
                    />
                )}
                <Link
                    href={route("ranking")}
                    className={clsx(
                        "inline-flex items-center w-full font-semibold transition-colors duration-150 hover:text-gray-800 dark:hover:text-gray-200",
                        route().current("ranking") &&
                            "text-red-800 dark:text-red-100"
                    )}
                >
                    <FaSignal className="text-xl" />
                    <span className="ml-4">Peringkat</span>
                </Link>
            </li>
            <li className="relative px-6 py-3">
                {route().current("simulation") && (
                    <span
                        className="absolute inset-y-0 left-0 w-2 bg-red-800 dark:bg-red-500 rounded-tr-lg rounded-br-lg"
                        aria-hidden="true"
                    />
                )}
                <Link
                    href={route("simulation")}
                    className={clsx(
                        "inline-flex items-center w-full font-semibold transition-colors duration-150 hover:text-gray-800 dark:hover:text-gray-200",
                        route().current("simulation") &&
                            "text-red-800 dark:text-red-100"
                    )}
                >
                    <FaPager className="text-xl" />
                    <span className="ml-4">Simulasi</span>
                </Link>
            </li>
        </ul>
    );
}
