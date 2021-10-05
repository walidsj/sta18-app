import React, { useEffect, useState } from "react";
import { Link } from "@inertiajs/inertia-react";
import { FaInstagram, FaTelegram } from "react-icons/fa";
import ApplicationLogo from "@/Components/ApplicationLogo";
import { Inertia } from "@inertiajs/inertia";

export default function ComingSoon({ due_date }) {
    const calculateTimeLeft = () => {
        const difference = +new Date(due_date) - +new Date();
        let timeLeft = {};

        if (difference > 0) {
            timeLeft = {
                h: Number(
                    Math.floor(difference / (1000 * 60 * 60 * 24))
                ).toLocaleString("en-US", {
                    minimumIntegerDigits: 2,
                    useGrouping: false,
                }),
                j: Number(
                    Math.floor((difference / (1000 * 60 * 60)) % 24)
                ).toLocaleString("en-US", {
                    minimumIntegerDigits: 2,
                    useGrouping: false,
                }),
                m: Number(
                    Math.floor((difference / 1000 / 60) % 60)
                ).toLocaleString("en-US", {
                    minimumIntegerDigits: 2,
                    useGrouping: false,
                }),
                d: Number(Math.floor((difference / 1000) % 60)).toLocaleString(
                    "en-US",
                    { minimumIntegerDigits: 2, useGrouping: false }
                ),
            };
        }

        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);
    });

    const timerComponents = [];

    Object.keys(timeLeft).forEach((interval) => {
        if (!timeLeft[interval]) {
            return;
        }

        timerComponents.push(
            <span>
                {timeLeft[interval]}
                {interval}
            </span>
        );
    });

    useEffect(() => {
        if (!timerComponents.length) return Inertia.visit(route("login"));
    }, [timerComponents]);

    return (
        <div
            className="h-screen bg-red-900 flex flex-col justify-center items-center py-6"
            style={{
                background: "url('/images/bg.jpg')",
                backgroundSize: "cover",
            }}
        >
            <div>
                <Link
                    href="/"
                    className="flex flex-col items-center gap-2 text-white"
                >
                    <ApplicationLogo className="fill-current text-white w-28 h-28 rounded-full" />
                </Link>
            </div>

            <div className="flex flex-row gap-4 font-serif text-2xl w-full sm:max-w-md mt-6 px-6 py-4 overflow-hidden justify-center items-center text-white text-center">
                {timerComponents.length ? (
                    timerComponents
                ) : (
                    <span>Time's coming!</span>
                )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 text-sm font-bold text-white items-center justify-center w-full sm:max-w-md mt-3 px-6 py-4 overflow-hidden">
                <a
                    className="flex items-center"
                    href="https://instagram.com/sta18pknstan"
                    target="_blank"
                >
                    <FaInstagram className="mr-1" /> @sta18pknstan
                </a>
                <a
                    className="flex items-center"
                    href="https://t.me/sta18pknstan"
                    target="_blank"
                >
                    <FaTelegram className="mr-1" /> Portal Informasi STA 2018
                </a>
            </div>
        </div>
    );
}
