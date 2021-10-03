import React from "react";
import { Link } from "@inertiajs/inertia-react";
import clsx from "clsx";

const PageLink = ({ active, label, url }) => {
    return (
        <Link
            className={clsx(
                "mr-1 mb-1 py-1 px-2 border border-red-800 rounded-2xl text-sm shadow-lg",
                active ? "text-white bg-red-800" : "bg-white"
            )}
            href={url}
        >
            <span dangerouslySetInnerHTML={{ __html: label }}></span>
        </Link>
    );
};

const PageInactive = ({ label }) => {
    return (
        <button
            disabled="disabled"
            className={clsx(
                "mr-1 mb-1 py-1 px-2 text-sm border rounded-2xl bg-white border-red-300 text-red shadow-lg disabled:opacity-50"
            )}
            dangerouslySetInnerHTML={{ __html: label }}
        />
    );
};

export default ({ links = [] }) => {
    return (
        <div className="flex flex-wrap">
            {links.map(({ active, label, url }) => {
                return url === null ? (
                    <PageInactive key={label} label={label} />
                ) : (
                    <PageLink
                        key={label}
                        label={label}
                        active={active}
                        url={url}
                    />
                );
            })}
        </div>
    );
};
