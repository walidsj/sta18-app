import React from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head } from "@inertiajs/inertia-react";
import BackButton from "@/Components/BackButton";
import _ from "lodash";
import Pagination from "@/Components/Pagination";
import clsx from "clsx";

export default function Ranking({ auth, pagination, user_info, major_info }) {
    let first_item = Number(pagination.first_item) - 1;
    return (
        <Authenticated>
            <Head title="Peringkatku" />

            <BackButton href={route("user_gpa")} title="Peringkatku" />

            <div>
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                    Data Peringkatku
                </h2>
                <span className="text-sm text-gray-700">
                    Peringkat berdasarkan data yang kamu isi.
                </span>
            </div>

            <div className="flex flex-row gap-3 items-center justify-between p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
                <div className="flex flex-row gap-3 items-center">
                    <img
                        src={`https://ui-avatars.com/api/?name=${auth.user.name}&color=7F9CF5&background=EBF4FF`}
                        alt={auth.user.name}
                        className="object-cover w-16 h-16 rounded-full"
                    />
                    <div className="flex flex-col">
                        <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                            {auth.user.name}
                        </p>
                        <p className="text-lg font-bold text-gray-700 dark:text-gray-200">
                            {auth.user.npm}
                        </p>
                    </div>
                </div>
                <div className="flex flex-col">
                    <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                        Peringkat
                    </p>
                    <p className="text-2xl font-bold text-gray-700 dark:text-gray-200">
                        {user_info.rank}
                    </p>
                    <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                        dari {pagination.list.total}
                    </p>
                </div>
            </div>

            <div className="grid gap-4 grid-cols-3 items-center p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
                <div className="flex flex-col gap-1 text-left">
                    <h5 className="text-xs">Indeks Prestasi Kumulatif</h5>
                    <span className="text-2xl font-bold text-gray-700">
                        {Number(user_info.data.cum_score).toFixed(2)}
                    </span>
                </div>
                <div className="flex flex-col gap-1 text-left">
                    <h5 className="text-xs">Seleksi Kompetensi Dasar</h5>
                    <span className="text-2xl font-bold text-gray-700">
                        {Number(user_info.data.skd_score).toFixed(0)}
                    </span>
                </div>
                <div className="flex flex-col gap-1 text-left">
                    <h5 className="text-xs">Nilai Akhir</h5>
                    <span className="text-2xl font-bold text-gray-700">
                        {Number(user_info.data.final_score).toFixed(2)}
                    </span>
                </div>
            </div>

            <div>
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                    Statistik Program Studi
                </h2>
                <span className="text-sm text-gray-700">
                    Data berdasarkan yang diisi mahasiswa.
                </span>
            </div>

            <div className="flex flex-col gap-3 p-4 text-gray-800 bg-white rounded-xl shadow-md dark:bg-gray-800">
                <span className="font-bold">Indeks Prestasi Kumulatif</span>
                <div className="grid gap-4 grid-cols-3 items-center">
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Nilai Minimal</h5>
                        <span className="text-xl font-bold text-gray-700">
                            {Number(major_info.cum_scores.min).toFixed(2)}
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Nilai Maksimal</h5>
                        <span className="text-xl font-bold text-gray-700">
                            {Number(major_info.cum_scores.max).toFixed(2)}
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Rata-rata</h5>
                        <span className="text-xl font-bold text-gray-700">
                            {Number(major_info.cum_scores.avg).toFixed(2)}
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-3 p-4 text-gray-800 bg-white rounded-xl shadow-md dark:bg-gray-800">
                <span className="font-bold">Seleksi Kompetensi Dasar</span>
                <div className="grid gap-4 grid-cols-3 items-center">
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Nilai Minimal</h5>
                        <span className="text-xl font-bold text-gray-700">
                            {Number(major_info.skd_scores.min).toFixed(0)}
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Nilai Maksimal</h5>
                        <span className="text-xl font-bold text-gray-700">
                            {Number(major_info.skd_scores.max).toFixed(0)}
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Rata-rata</h5>
                        <span className="text-xl font-bold text-gray-700">
                            {Number(major_info.skd_scores.avg).toFixed(0)}
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-3 p-4 text-gray-800 bg-white rounded-xl shadow-md dark:bg-gray-800">
                <span className="font-bold">Nilai Akhir</span>
                <div className="grid gap-4 grid-cols-3 items-center">
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Nilai Minimal</h5>
                        <span className="text-xl font-bold text-gray-700">
                            {Number(major_info.final_scores.min).toFixed(2)}
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Nilai Maksimal</h5>
                        <span className="text-xl font-bold text-gray-700">
                            {Number(major_info.final_scores.max).toFixed(2)}
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Rata-rata</h5>
                        <span className="text-xl font-bold text-gray-700">
                            {Number(major_info.final_scores.avg).toFixed(2)}
                        </span>
                    </div>
                </div>
            </div>

            <div>
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                    Daftar Peringkat
                </h2>
                <span className="text-sm text-gray-700">
                    Data pemeringkatan teman-teman kamu.
                </span>
            </div>

            <div className="p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
                <div className="overflow-auto lg:overflow-visible ">
                    <table className="table text-sm w-full">
                        <thead className="border-b border-gray-200">
                            <tr>
                                <th className="p-3">No.</th>
                                <th className="p-3 text-left">NPM</th>
                                <th className="p-3 text-left">IPK</th>
                                <th className="p-3 text-left">SKD</th>
                                <th className="p-3 text-left">Nilai Akhir</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pagination.list.data.map((user) => {
                                first_item++;
                                return (
                                    <tr
                                        key={user.id}
                                        className={clsx(
                                            "rounded-lg",
                                            user.id === auth.user.id &&
                                                "bg-yellow-100"
                                        )}
                                    >
                                        <td className="p-3 text-center font-bold">
                                            {first_item}
                                        </td>
                                        <td className="p-3">{user.npm}</td>
                                        <td className="p-3">
                                            {Number(user.cum_score).toFixed(2)}
                                        </td>
                                        <td className="p-3">
                                            {Number(user.skd_score).toFixed(0)}
                                        </td>
                                        <td className="p-3 font-bold">
                                            {Number(user.final_score).toFixed(
                                                2
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            <Pagination links={pagination.list.links} />
        </Authenticated>
    );
}
