import React from "react";
import { Link } from "@inertiajs/inertia-react";
import ApplicationLogo from "./ApplicationLogo";
import NavLink from "./NavLink";

export default function Sidebar({ children }) {
    return (
        <aside className="z-20 hidden overflow-y-auto bg-white rounded-xl shadow-lg dark:bg-gray-800 md:block flex-shrink-0">
            <div className="py-2 text-gray-500 dark:text-gray-400">
                {children}
            </div>
        </aside>
    );
}
