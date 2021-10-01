import React from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head } from "@inertiajs/inertia-react";
import {
    FaArrowCircleRight,
    FaBuilding,
    FaDesktop,
    FaFlagCheckered,
    FaGraduationCap,
} from "react-icons/fa";

export default function Dashboard(props) {
    return (
        <Authenticated>
            <Head title="Beranda" />

            <img
                className="rounded-xl shadow-md mb-2"
                src="images/banner.png"
                alt="img/banner/1.png"
            />

            <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                Nilaiku
            </h2>

            <div className="grid gap-4 grid-cols-2 xl:grid-cols-3">
                <div className="flex flex-col gap-3 md:flex-row md:items-center text-center md:text-left p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
                    <div className="flex p-3 w-12 h-12 justify-center items-center mx-auto md:mx-0 text-green-800 bg-green-200 rounded-full dark:text-green-100 dark:bg-green-500">
                        <FaGraduationCap className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Indeks Prestasi Kumulatif
                        </p>
                        <p className="text-xl font-semibold text-gray-700 dark:text-gray-200">
                            4.0
                        </p>
                    </div>
                </div>

                <div className="flex flex-col gap-3 md:flex-row md:items-center text-center md:text-left p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
                    <div className="flex p-3 w-12 h-12 justify-center items-center mx-auto md:mx-0 text-red-800 bg-red-200 rounded-full dark:text-red-100 dark:bg-red-500">
                        <FaDesktop className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Seleksi Kompetensi Dasar
                        </p>
                        <p className="text-xl font-semibold text-gray-700 dark:text-gray-200">
                            Belum Diisi
                        </p>
                    </div>
                </div>

                <div className="flex flex-col gap-3 md:flex-row md:items-center text-center md:text-left p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
                    <div className="flex p-3 w-12 h-12 justify-center items-center mx-auto md:mx-0 text-red-800 bg-red-200 rounded-full dark:text-red-100 dark:bg-red-500">
                        <FaFlagCheckered className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Nilai Perhitungan Akhir
                        </p>
                        <p className="text-xl font-semibold text-gray-700 dark:text-gray-200">
                            Belum Diisi
                        </p>
                    </div>
                </div>

                <div className="flex flex-col gap-3 md:hidden text-center p-4 rounded-xl dark:bg-gray-800 justify-center items-center">
                    <FaArrowCircleRight className="text-gray-500 h-8 w-8 justify-center items-center mx-auto" />
                    <div className="flex flex-col gap-1">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Lihat Pemeringkatan
                        </p>
                    </div>
                </div>
            </div>

            <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                Pilihan Instansiku
            </h2>

            <div className="grid gap-4 mb-4 lg:grid-cols-2">
                <div className="flex items-center p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
                    <div className="p-3 mr-4 text-red-800 bg-red-200 rounded-full dark:text-red-100 dark:bg-red-500">
                        <FaBuilding className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Pilihan 1
                        </p>
                        <p className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                            Belum Dipilih
                        </p>
                    </div>
                </div>

                <div className="flex items-center p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
                    <div className="p-3 mr-4 text-red-800 bg-red-200 rounded-full dark:text-red-100 dark:bg-red-500">
                        <FaBuilding className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Pilihan 2
                        </p>
                        <p className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                            Belum Dipilih
                        </p>
                    </div>
                </div>

                <div className="flex items-center p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
                    <div className="p-3 mr-4 text-red-800 bg-red-200 rounded-full dark:text-red-100 dark:bg-red-500">
                        <FaBuilding className="h-6 w-6" />
                    </div>
                    <div className="flex flex-col gap-1">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Pilihan 3
                        </p>
                        <p className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                            Belum Dipilih
                        </p>
                    </div>
                </div>

                <div className="flex flex-col gap-3 md:hidden text-center p-4 rounded-xl dark:bg-gray-800 justify-center items-center">
                    <FaArrowCircleRight className="text-gray-500 h-8 w-8 justify-center items-center mx-auto" />
                    <div className="flex flex-col gap-1">
                        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                            Lihat Simulasi
                        </p>
                    </div>
                </div>
            </div>
        </Authenticated>
    );
}
