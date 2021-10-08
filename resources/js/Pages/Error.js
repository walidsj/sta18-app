import React from "react";
import Guest from "@/Layouts/Guest";
import { Link } from "@inertiajs/inertia-react";
import Button from "@/Components/Button";

export default function Error({ status }) {
    const title = {
        503: "503: Service Unavailable",
        500: "500: Server Error",
        404: "404: Page Not Found",
        403: "403: Forbidden",
    }[status];

    const description = {
        503: "Sorry, we are doing some maintenance. Please check back soon.",
        500: "Whoops, something went wrong on our servers.",
        404: "Sorry, the page you are looking for could not be found.",
        403: "Sorry, you are forbidden from accessing this page.",
    }[status];

    return (
        <Guest>
            <div className="flex flex-col text-center">
                <h1 className="font-bold text-lg">{title}</h1>
                <p>{description}</p>
                <Link href={route("login")}>
                    <Button className="mx-auto mt-4">Back to Home</Button>
                </Link>
            </div>
        </Guest>
    );
}
