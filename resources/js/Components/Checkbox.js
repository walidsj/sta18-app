import React from "react";

export default function Checkbox({ name, value, handleChange }) {
    return (
        <input
            type="checkbox"
            name={name}
            value={value}
            className="rounded-xl border-gray-300 text-red-800 shadow-sm focus:border-red-600 focus:ring focus:ring-red-200 focus:ring-opacity-50"
            onChange={(e) => handleChange(e)}
        />
    );
}
