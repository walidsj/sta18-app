import React from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head, Link } from "@inertiajs/inertia-react";
import { FaBook, FaDesktop } from "react-icons/fa";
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

            <div className="grid gap-4 grid-cols-2 xl:grid-cols-2">
                {semesters.map(
                    ({ id, name, courses_count, locked_user_gpas_count }) => (
                        <Link
                            key={id}
                            href={route("user_gpa.show", id)}
                            className="flex flex-col gap-3 md:flex-row md:items-center text-center md:text-left p-4 bg-white rounded-xl shadow-md dark:bg-gray-800"
                        >
                            <div
                                className={clsx(
                                    "flex p-3 w-12 h-12 justify-center items-center mx-auto md:mx-0  rounded-full dark:text-red-100 dark:bg-red-500",
                                    locked_user_gpas_count === courses_count
                                        ? "text-green-800 bg-green-200"
                                        : "text-red-800 bg-red-200"
                                )}
                            >
                                <FaBook className="h-6 w-6" />
                            </div>
                            <div className="flex flex-col">
                                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                    {name}
                                </p>
                                <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                                    {courses_count} Mata Kuliah
                                </p>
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
                    <div className="flex flex-col">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Seleksi Kompetensi Dasar
                        </p>
                        <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                            Nilai SKD
                        </p>
                    </div>
                </Link>
            </div>
        </Authenticated>
    );
}
