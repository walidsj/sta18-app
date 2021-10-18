import clsx from "clsx";
import React from "react";
import { ImSpinner } from "react-icons/im";

export default function Button({
    type = "submit",
    className = "",
    processing,
    children,
    onClick,
    disabled,
}) {
    return (
        <button
            type={type}
            className={clsx(
                `inline-flex items-center px-4 py-2 bg-red-900 border border-transparent rounded-xl text-md font-bold text-white uppercase active:bg-gray-900 shadow-lg transition ease-in-out duration-150`,
                (processing || disabled) && "opacity-25",
                className
            )}
            disabled={processing}
            onClick={onClick}
        >
            {processing && <ImSpinner className="mr-2 animate-spin" />}
            {children}
        </button>
    );
}
