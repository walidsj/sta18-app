import React from "react";

export default function Sidebar({ children }) {
    return (
        <aside className="z-20 hidden overflow-y-auto bg-white rounded-xl shadow-md dark:bg-gray-800 md:block md:sticky top-24 flex-shrink-0">
            <div className="py-2 text-gray-700 dark:text-gray-400">
                {children}
            </div>
        </aside>
    );
}
