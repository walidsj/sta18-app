import React from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head, Link } from "@inertiajs/inertia-react";
import { FaBook, FaDesktop, FaLock } from "react-icons/fa";
import BackButton from "@/Components/BackButton";
import clsx from "clsx";

export default function UserGpa({ semesters, user_skd }) {
    return (
        <Authenticated>
            <Head title="Nilaiku" />

            <BackButton title="Nilaiku" />

            <div>
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                    Indeks Prestasi
                </h2>
                <span className="text-sm text-gray-700">
                    Data Indeks Prestasi per Semester
                </span>
            </div>

            <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                {semesters.map(
                    ({
                        id,
                        name,
                        courses_count,
                        locked_user_gpas_count,
                        user_gpas_count,
                    }) => (
                        <Link
                            key={id}
                            href={route("user_gpa.show", id)}
                            className="flex flex-row gap-3 items-center text-left p-4 bg-white rounded-xl shadow-md dark:bg-gray-800"
                        >
                            <div
                                className={clsx(
                                    "flex p-3 w-12 h-12 justify-center items-center mx-auto md:mx-0 rounded-full dark:text-red-100 dark:bg-red-500",
                                    Number(locked_user_gpas_count) ===
                                        Number(courses_count)
                                        ? "text-green-800 bg-green-200"
                                        : Number(locked_user_gpas_count) !==
                                              Number(courses_count) &&
                                          Number(user_gpas_count) ===
                                              Number(courses_count)
                                        ? "text-yellow-800 bg-yellow-200"
                                        : "text-red-800 bg-red-200"
                                )}
                            >
                                <FaBook className="h-6 w-6" />
                            </div>
                            <div className="flex flex-col w-full">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                    {name}
                                </p>
                                <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                                    {courses_count} Mata Kuliah
                                </p>
                            </div>
                            <div className="self-end justify-self-end text-xs text-gray-400 dark:text-gray-700 text-right">
                                {Number(user_gpas_count) === 0 && "Belum Diisi"}

                                {Number(user_gpas_count) !== 0 &&
                                    Number(user_gpas_count) <
                                        Number(courses_count) &&
                                    "Belum Lengkap"}

                                {Number(locked_user_gpas_count) !==
                                    Number(courses_count) &&
                                    Number(user_gpas_count) ===
                                        Number(courses_count) &&
                                    "Belum Kunci"}

                                {Number(locked_user_gpas_count) ===
                                    Number(courses_count) && <FaLock />}
                            </div>
                        </Link>
                    )
                )}
            </div>

            <div>
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                    Seleksi Kompetensi Dasar
                </h2>
                <span className="text-sm text-gray-700">
                    Data Nilai SKD saat SPMB
                </span>
            </div>

            <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
                <Link
                    href={route("user_skd")}
                    className="flex flex-row gap-3 items-center text-left p-4 bg-white rounded-xl shadow-md dark:bg-gray-800"
                >
                    <div
                        className={clsx(
                            "flex p-3 w-12 h-12 justify-center items-center mx-auto md:mx-0 rounded-full dark:text-red-100 dark:bg-red-500",
                            user_skd && user_skd.locked === 1
                                ? "text-green-800 bg-green-200"
                                : user_skd && !user_skd.locked
                                ? "text-yellow-800 bg-yellow-200"
                                : "text-red-800 bg-red-200"
                        )}
                    >
                        <FaDesktop className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col w-full">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Seleksi Kompetensi Dasar
                        </p>
                        <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                            Nilai SKD
                        </p>
                    </div>
                    <div className="self-end justify-self-end text-xs text-gray-400 dark:text-gray-700 text-right">
                        {!user_skd && "Belum Diisi"}

                        {user_skd && !user_skd.locked && "Belum Kunci"}

                        {user_skd && user_skd.locked === 1 && <FaLock />}
                    </div>
                </Link>
            </div>
        </Authenticated>
    );
}
