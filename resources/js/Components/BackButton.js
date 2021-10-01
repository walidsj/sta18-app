import { Link } from "@inertiajs/inertia-react";
import React from "react";
import { FaChevronLeft } from "react-icons/fa";

export default function BackButton({
    href = route("dashboard"),
    title = "Kembali",
}) {
    return (
        <div>
            <div className="flex flex-row gap-3 items-center">
                <Link href={href}>
                    <FaChevronLeft className="text-xl text-red-900" />
                </Link>
                <h2 className="font-bold text-2xl">{title}</h2>
            </div>
        </div>
    );
}
