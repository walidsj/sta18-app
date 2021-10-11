import clsx from "clsx";
import React, { useEffect, useRef } from "react";

export default function Textarea({
    type = "text",
    rows = 2,
    name,
    value,
    className,
    autoComplete,
    required,
    isFocused,
    handleChange,
    placeholder,
    id,
    isError,
    disabled,
    children,
}) {
    const textarea = useRef();

    useEffect(() => {
        if (isFocused) {
            textarea.current.focus();
        }
    }, []);

    return (
        <div className="flex flex-col items-start relative">
            <textarea
                id={id}
                rows={rows}
                type={type}
                name={name}
                value={value}
                className={clsx(
                    `border-gray-200 focus:border-red-300 focus:ring focus:ring-red-200 focus:ring-opacity-50 rounded-xl shadow-lg `,
                    className,
                    isError && "border-red-700"
                )}
                ref={textarea}
                autoComplete={autoComplete}
                required={required}
                onChange={(e) => handleChange(e)}
                placeholder={placeholder}
                disabled={disabled}
            />
            {children}
            {isError && (
                <span className="text-xs text-red-700 mt-2">{isError}</span>
            )}
        </div>
    );
}
