import React from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head } from "@inertiajs/inertia-react";
import BackButton from "@/Components/BackButton";
import _ from "lodash";
import Pagination from "@/Components/Pagination";
import clsx from "clsx";
import { useEffect } from "react";

export default function Ranking({ auth, users, users_paginate }) {
    /**
     * hitung masing-masing score
     *
     */

    const skd_scores = users.map(({ skd_score }) => {
        return skd_score;
    });

    const cum_scores = users.map(({ cum_score }) => {
        return cum_score;
    });

    const final_scores = users.map(({ final_score }) => {
        return final_score;
    });

    /**
     * mencari data user (saya)
     *
     * @returns var
     */
    const user_data = users.find(({ id }) => {
        return id === auth.user.id;
    });

    /**
     * menghitung ranking user (saya)
     *
     * @returns var
     */
    const user_rank = (id) => {
        return (
            Number(
                users.findIndex(function (user) {
                    return user.id == id;
                })
            ) + 1
        );
    };

    useEffect(() => {
        const redirectIfTherIsNoUser = () => {
            if (!user_data) return window.location.replace(route("user_gpa"));
        };

        redirectIfTherIsNoUser();
    }, []);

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
                        {user_rank(auth.user.id)}
                    </p>
                    <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                        dari {users.length}
                    </p>
                </div>
            </div>

            <div className="grid gap-4 grid-cols-3 items-center p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
                <div className="flex flex-col gap-1 text-left">
                    <h5 className="text-xs">Indeks Prestasi Kumulatif</h5>
                    <span className="text-2xl font-bold text-gray-700">
                        {Number(user_data?.cum_score).toFixed(2)}
                    </span>
                </div>
                <div className="flex flex-col gap-1 text-left">
                    <h5 className="text-xs">Seleksi Kompetensi Dasar</h5>
                    <span className="text-2xl font-bold text-gray-700">
                        {Number(user_data?.skd_score).toFixed(0)}
                    </span>
                </div>
                <div className="flex flex-col gap-1 text-left">
                    <h5 className="text-xs">Nilai Akhir</h5>
                    <span className="text-2xl font-bold text-gray-700">
                        {Number(user_data?.final_score).toFixed(2)}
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
                            {Number(_.min(cum_scores)).toFixed(2)}
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Nilai Maksimal</h5>
                        <span className="text-xl font-bold text-gray-700">
                            {Number(_.max(cum_scores)).toFixed(2)}
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Rata-rata</h5>
                        <span className="text-xl font-bold text-gray-700">
                            {Number(_.mean(cum_scores)).toFixed(2)}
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
                            {Number(_.min(skd_scores)).toFixed(0)}
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Nilai Maksimal</h5>
                        <span className="text-xl font-bold text-gray-700">
                            {Number(_.max(skd_scores)).toFixed(0)}
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Rata-rata</h5>
                        <span className="text-xl font-bold text-gray-700">
                            {Number(_.mean(skd_scores)).toFixed(0)}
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
                            {Number(_.min(final_scores)).toFixed(2)}
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Nilai Maksimal</h5>
                        <span className="text-xl font-bold text-gray-700">
                            {Number(_.max(final_scores)).toFixed(2)}
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Rata-rata</h5>
                        <span className="text-xl font-bold text-gray-700">
                            {Number(_.mean(final_scores)).toFixed(2)}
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
                            {users_paginate.data.map((user) => {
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
                                            {user_rank(user.id)}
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

            <Pagination links={users_paginate.links} />
        </Authenticated>
    );
}
