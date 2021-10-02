import React from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head, Link, usePage } from "@inertiajs/inertia-react";
import {
    FaBuilding,
    FaDesktop,
    FaFlagCheckered,
    FaGraduationCap,
} from "react-icons/fa";
import clsx from "clsx";

export default function Dashboard({ courses_count, locked_user_gpas_count }) {
    console.log(usePage().props);

    return (
        <Authenticated>
            <Head title="Beranda" />

            <img
                className="rounded-xl shadow-md mb-2"
                src="images/banner.png"
                alt="img/banner/1.png"
            />

            <div>
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                    Nilaiku
                </h2>
                <span className="text-sm text-gray-700">
                    Kamu bisa klik kotak untuk lihat detailnya.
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
                    <div className="flex flex-col">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Indeks Prestasi Kumulatif
                        </p>
                        <p className="text-lg md:text-xl font-semibold text-gray-700 dark:text-gray-200">
                            {courses_count === locked_user_gpas_count
                                ? "4.00"
                                : "Belum Diisi"}
                        </p>
                    </div>
                </Link>

                <Link
                    href={route("user_gpa")}
                    className="flex flex-col gap-3 md:flex-row md:items-center text-center md:text-left p-4 bg-white rounded-xl shadow-md dark:bg-gray-800"
                >
                    <div className="flex p-3 w-12 h-12 justify-center items-center mx-auto md:mx-0 text-red-800 bg-red-200 rounded-full dark:text-red-100 dark:bg-red-500">
                        <FaDesktop className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Seleksi Kompetensi Dasar
                        </p>
                        <p className="text-lg md:text-xl font-semibold text-gray-700 dark:text-gray-200">
                            Belum Diisi
                        </p>
                    </div>
                </Link>

                <Link
                    href={route("user_gpa")}
                    className="flex flex-col gap-3 md:flex-row md:items-center text-center md:text-left p-4 bg-white rounded-xl shadow-md dark:bg-gray-800"
                >
                    <div className="flex p-3 w-12 h-12 justify-center items-center mx-auto md:mx-0 text-red-800 bg-red-200 rounded-full dark:text-red-100 dark:bg-red-500">
                        <FaFlagCheckered className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Nilai Perhitungan Akhir
                        </p>
                        <p className="text-lg md:text-xl font-semibold text-gray-700 dark:text-gray-200">
                            Belum Diisi
                        </p>
                    </div>
                </Link>
            </div>

            <div className="mt-2">
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                    Pilihan Instansiku
                </h2>
                <span className="text-sm text-gray-700">
                    Kamu bisa klik kotak untuk lihat detailnya.
                </span>
            </div>

            <div className="grid gap-4 mb-4 lg:grid-cols-2">
                <div className="flex items-center p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
                    <div className="p-3 mr-4 text-red-800 bg-red-200 rounded-full dark:text-red-100 dark:bg-red-500">
                        <FaBuilding className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Pilihan 1
                        </p>
                        <p className="text-lg md:text-xl font-semibold text-gray-700 dark:text-gray-200">
                            Belum Diisi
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
                        <p className="text-lg md:text-xl font-semibold text-gray-700 dark:text-gray-200">
                            Belum Diisi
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
                        <p className="text-lg md:text-xl font-semibold text-gray-700 dark:text-gray-200">
                            Belum Diisi
                        </p>
                    </div>
                </div>
            </div>
        </Authenticated>
    );
}
