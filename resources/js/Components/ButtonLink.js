import { Link } from "@inertiajs/inertia-react";
import clsx from "clsx";
import React from "react";

export default function ButtonLink({ className = "", href, method, children }) {
    return (
        <Link
            as="button"
            href={href}
            method={method}
            className={clsx(
                `inline-flex items-center px-4 py-2 bg-red-900 border border-transparent rounded-xl text-md font-bold text-white uppercase active:bg-gray-900 shadow-lg transition ease-in-out duration-150`,
                className
            )}
        >
            {children}
        </Link>
    );
}
