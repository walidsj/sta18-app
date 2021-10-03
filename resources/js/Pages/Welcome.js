import React from "react";
import { Head } from "@inertiajs/inertia-react";
import Authenticated from "@/Layouts/Authenticated";

export default function Welcome() {
    return (
        <Authenticated>
            <Head title="Coming Soon" />
            <div className="flex flex-col gap-3 justify-center items-center h-72">
                <img
                    src="/images/coming-soon.png"
                    alt="Coming Soon"
                    className="fill-current w-32 h-32"
                />
                <span>Silakan tunggu informasi selanjutnya!</span>
            </div>
        </Authenticated>
    );
}
