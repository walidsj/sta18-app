import React from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head, Link, usePage } from "@inertiajs/inertia-react";
import {
    FaBuilding,
    FaDesktop,
    FaFlagCheckered,
    FaGraduationCap,
    FaLock,
} from "react-icons/fa";
import clsx from "clsx";
import { Line } from "react-chartjs-2";
import _ from "lodash";

export default function Dashboard({ user_gpas, user_skd }) {
    /**
     * menghitung properti kursus, yg sudah diisi, dan yg sudah di lock
     *
     * @returns array
     */
    const courses_count = user_gpas
        .map(({ courses }) => {
            return courses.map(({ name }) => {
                return name;
            }).length;
        })
        .reduce((a, b) => a + b, 0);

    const locked_user_gpas_count = user_gpas
        .map(({ user_gpas }) => {
            return user_gpas.filter(({ locked }) => {
                return locked;
            }).length;
        })
        .reduce((a, b) => a + b, 0);

    const user_gpas_count = user_gpas
        .map(({ user_gpas }) => {
            return user_gpas.length;
        })
        .reduce((a, b) => a + b, 0);

    /**
     * mencari nama semester [*, *, *, dst.]
     *
     * @returns array
     */
    const semester_names = user_gpas
        .filter((semester) => {
            return semester.showed;
        })
        .map((semester) => {
            return semester.name;
        });

    /**
     * hitung skd [*, *, *, dst.]
     *
     * @returns array
     */
    const semester_skd = semester_names.map((a) => {
        return Number((Number(user_skd?.score) * 4) / 500).toFixed(2);
    });

    /**
     * menghitung ip per semester [*, *, *, dst.]
     *
     * @returns array
     */
    const semester_gpa = () => {
        const credit_user_sum = user_gpas
            .filter((semester) => {
                return semester.showed;
            })
            .map(({ courses }) => {
                return courses
                    .map(({ credit }) => {
                        return credit;
                    })
                    .reduce((a, b) => a + b, 0);
            });

        const score_user_sum = user_gpas
            .filter((semester) => {
                return semester.showed;
            })
            .map(({ user_gpas, courses }) => {
                return user_gpas
                    .map(({ gpa, course_id }) => {
                        return (
                            Number(gpa.score) *
                            Number(
                                courses.find(({ id }) => {
                                    return id === course_id;
                                }).credit
                            )
                        );
                    })
                    .reduce((a, b) => a + b, 0);
            })
            .map(function (n, i) {
                return Number(n / credit_user_sum[i])
                    .toFixed(3)
                    .toString()
                    .substring(0, 4);
            });

        return score_user_sum;
    };

    /**
     * menghitung ip kumulatif
     *
     * @returns number
     */
    const cummulative_gpa = () => {
        const score_user_sum = user_gpas
            .map(({ user_gpas, courses }) => {
                return user_gpas
                    .map(({ gpa, course_id }) => {
                        return (
                            Number(gpa.score) *
                            Number(
                                courses.find(({ id }) => {
                                    return id === course_id;
                                }).credit
                            )
                        );
                    })
                    .reduce((a, b) => a + b, 0);
            })
            .reduce((a, b) => a + b, 0);

        const credit_user_sum = user_gpas
            .map(({ courses }) => {
                return courses
                    .map(({ credit }) => {
                        return credit;
                    })
                    .reduce((a, b) => a + b, 0);
            })
            .reduce((a, b) => a + b, 0);

        return Number(score_user_sum / credit_user_sum)
            .toFixed(3)
            .toString()
            .substring(0, 4);
    };

    /**
     * instansiasi chart js
     *
     * @returns void
     */
    const data = {
        labels: semester_names,
        datasets: [
            {
                label: "IP Semester",
                data: semester_gpa(),
                fill: false,
                borderColor: "#991b1b",
            },
            {
                label: "SKD (Konversi)",
                data: semester_skd,
                fill: false,
                borderColor: "#f87171",
                hidden: true,
            },
        ],
    };

    const options = {
        responsive: true,
        scales: {
            yAxes: [
                {
                    ticks: {
                        beginAtZero: true,
                    },
                },
            ],
        },
    };

    return (
        <Authenticated>
            <Head title="Beranda" />

            <img
                className="rounded-xl shadow-md mb-2"
                src="images/banner.jpg"
                alt="banner STA 18"
            />

            <div>
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                    Nilaiku
                </h2>
                <span className="text-sm text-gray-700">
                    Perhitungan nilai akhir berdasarkan 60% IPK dan 40% SKD.
                </span>
            </div>

            <div className="grid gap-4 grid-cols-2 xl:grid-cols-3">
                <Link
                    href={route("user_gpa")}
                    className={clsx(
                        "flex flex-col gap-3 md:flex-row md:items-center text-center md:text-left p-4 bg-white rounded-xl shadow-md dark:bg-gray-800"
                    )}
                >
                    <div
                        className={clsx(
                            "flex p-3 w-12 h-12 justify-center items-center mx-auto md:mx-0 text-red-800 bg-red-200 rounded-full dark:text-red-100 dark:bg-red-500",
                            courses_count === locked_user_gpas_count &&
                                "text-green-800 bg-green-200"
                        )}
                    >
                        <FaGraduationCap className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col w-full">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Nilai IPK
                        </p>

                        {!user_gpas_count && user_gpas_count === 0 && (
                            <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                                Belum Diisi
                            </p>
                        )}

                        {user_gpas_count > 0 &&
                            locked_user_gpas_count !== courses_count && (
                                <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                                    Belum Dikunci
                                </p>
                            )}

                        {locked_user_gpas_count === courses_count &&
                            locked_user_gpas_count !== 0 && (
                                <p className="text-xl font-bold text-gray-700 dark:text-gray-200">
                                    {cummulative_gpa()}
                                </p>
                            )}
                    </div>

                    {locked_user_gpas_count === courses_count &&
                        locked_user_gpas_count !== 0 && (
                            <div className="self-end justify-self-end text-xs text-gray-400 dark:text-gray-700 text-right">
                                <FaLock />
                            </div>
                        )}
                </Link>

                <Link
                    href={route("user_gpa")}
                    className="flex flex-col gap-3 md:flex-row md:items-center text-center md:text-left p-4 bg-white rounded-xl shadow-md dark:bg-gray-800"
                >
                    <div
                        className={clsx(
                            "flex p-3 w-12 h-12 justify-center items-center mx-auto md:mx-0 rounded-full dark:text-red-100 dark:bg-red-500",
                            user_skd?.locked
                                ? " text-green-800 bg-green-200"
                                : "text-red-800 bg-red-200"
                        )}
                    >
                        <FaDesktop className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col w-full">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Nilai SKD
                        </p>

                        {!user_skd && (
                            <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                                Belum Diisi
                            </p>
                        )}

                        {user_skd && !user_skd.locked && (
                            <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                                Belum Dikunci
                            </p>
                        )}

                        {user_skd && user_skd.locked !== 0 && (
                            <p className="text-xl font-bold text-gray-700 dark:text-gray-200">
                                {user_skd.score}
                            </p>
                        )}
                    </div>

                    {user_skd && user_skd.locked !== 0 && (
                        <div className="self-end justify-self-end text-xs text-gray-400 dark:text-gray-700 text-right">
                            <FaLock />
                        </div>
                    )}
                </Link>

                <Link
                    href={route("user_gpa")}
                    className="flex flex-col gap-3 md:flex-row md:items-center text-center md:text-left p-4 bg-white rounded-xl shadow-md dark:bg-gray-800"
                >
                    <div
                        className={clsx(
                            "flex p-3 w-12 h-12 justify-center items-center mx-auto md:mx-0 rounded-full dark:text-red-100 dark:bg-red-500",
                            locked_user_gpas_count === courses_count &&
                                user_skd &&
                                user_skd.locked !== 0
                                ? " text-green-800 bg-green-200"
                                : "text-red-800 bg-red-200"
                        )}
                    >
                        <FaFlagCheckered className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col w-full">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Nilai Akhir
                        </p>

                        {locked_user_gpas_count === courses_count &&
                        user_skd &&
                        user_skd.locked !== 0 ? (
                            <p className="text-xl font-bold text-gray-700 dark:text-gray-200">
                                {Number(
                                    ((Number(user_skd.score) / 500) *
                                        (40 / 100) +
                                        (Number(cummulative_gpa()) / 4) *
                                            (60 / 100)) *
                                        100
                                ).toFixed(2)}
                            </p>
                        ) : (
                            <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                                Belum Lengkap
                            </p>
                        )}
                    </div>

                    {locked_user_gpas_count === courses_count &&
                        user_skd &&
                        user_skd.locked !== 0 && (
                            <div className="self-end justify-self-end text-xs text-gray-400 dark:text-gray-700 text-right">
                                <FaLock />
                            </div>
                        )}
                </Link>
            </div>

            <div className="mt-2">
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                    Grafik Nilaiku
                </h2>
                <span className="text-sm text-gray-700">
                    Data indeks prestasi per semester dan nilai SKD.
                </span>
            </div>

            <div className="grid gap-4 grid-cols-1 lg:grid-cols-4">
                <div className="flex lg:col-span-3 items-center p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
                    {!user_gpas_count && !user_skd && (
                        <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                            Data Belum Diisi
                        </p>
                    )}

                    {(locked_user_gpas_count !== courses_count ||
                        !user_skd) && (
                        <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                            Data Belum Lengkap
                        </p>
                    )}

                    {locked_user_gpas_count === courses_count &&
                        user_skd &&
                        user_skd.locked !== 0 && (
                            <Line data={data} options={options} />
                        )}
                </div>
            </div>

            {/* <div className="mt-2">
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                    Pilihan Instansiku
                </h2>
                <span className="text-sm text-gray-700">
                    Silakan tunggu informasi selanjutnya!
                </span>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
                <div className="flex items-center p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
                    <div className="p-3 mr-4 text-red-800 bg-red-200 rounded-full dark:text-red-100 dark:bg-red-500">
                        <FaBuilding className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Pilihan 1
                        </p>
                        <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                            Coming Soon
                        </p>
                    </div>
                </div>

                <div className="flex items-center p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
                    <div className="p-3 mr-4 text-red-800 bg-red-200 rounded-full dark:text-red-100 dark:bg-red-500">
                        <FaBuilding className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Pilihan 2
                        </p>
                        <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                            Coming Soon
                        </p>
                    </div>
                </div>

                <div className="flex items-center p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
                    <div className="p-3 mr-4 text-red-800 bg-red-200 rounded-full dark:text-red-100 dark:bg-red-500">
                        <FaBuilding className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Pilihan 3
                        </p>
                        <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                            Coming Soon
                        </p>
                    </div>
                </div>
            </div> */}
        </Authenticated>
    );
}
