import clsx from "clsx";
import React, { useEffect, useRef } from "react";

export default function Select({
    name,
    value,
    className,
    autoComplete,
    required,
    isFocused,
    handleChange,
    placeholder,
    id,
    options,
    isError,
    disabled,
}) {
    const input = useRef();

    useEffect(() => {
        if (isFocused) {
            input.current.focus();
        }
    }, []);

    return (
        <div className="flex flex-col items-start">
            <select
                id={id}
                name={name}
                value={value}
                className={clsx(
                    `border-gray-200 focus:border-red-300 focus:ring focus:ring-red-200 focus:ring-opacity-50 rounded-xl shadow-lg `,
                    className,
                    isError && "border-red-700"
                )}
                ref={input}
                autoComplete={autoComplete}
                required={required}
                onChange={(e) => handleChange(e)}
                disabled={disabled}
            >
                {placeholder && <option>{placeholder}</option>}
                {options.map(({ value, label }) => (
                    <option key={value} value={value}>
                        {label}
                    </option>
                ))}
            </select>
            {isError && (
                <span className="text-xs text-red-700 mt-2">{isError}</span>
            )}
        </div>
    );
}
