import React from "react";
import { Link } from "@inertiajs/inertia-react";
import clsx from "clsx";
import { FaHome } from "react-icons/fa";

export default function NavLink({ href, active, children }) {
    return (
        <ul>
            <li class="relative px-6 py-3">
                <span
                    class="absolute inset-y-0 left-0 w-1 bg-red-800 dark:bg-red-500 rounded-tr-lg rounded-br-lg"
                    aria-hidden="true"
                />
                <Link
                    href={href}
                    className={clsx(
                        "inline-flex items-center w-full text-sm font-semibold transition-colors duration-150 hover:text-gray-800 dark:hover:text-gray-200",
                        route().current("dashboard") &&
                            "text-gray-800 dark:text-gray-100"
                    )}
                >
                    <FaHome />
                    <span class="ml-4">Beranda</span>
                </Link>
            </li>
        </ul>
    );
}
