import React from "react";
import { Link } from "@inertiajs/inertia-react";
import ApplicationLogo from "./ApplicationLogo";
import NavLink from "./NavLink";

export default function Sidebar() {
    return (
        <aside class="z-20 hidden w-64 overflow-y-auto bg-white dark:bg-gray-800 md:block flex-shrink-0">
            <div class="py-10 text-gray-500 dark:text-gray-400">
                <div class="px-6 mb-6">
                    <ApplicationLogo />
                </div>

                <NavLink />
            </div>
        </aside>
    );
}
