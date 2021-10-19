import React from "react";
import { Head, Link } from "@inertiajs/inertia-react";
import Authenticated from "@/Layouts/Authenticated";
import BackButton from "@/Components/BackButton";
import { FaBuilding, FaCircle, FaLock } from "react-icons/fa";
import clsx from "clsx";
import { Fragment } from "react";
import Button from "@/Components/Button";
import { Inertia } from "@inertiajs/inertia";
import swal from "sweetalert";
import Pagination from "@/Components/Pagination";

export default function ResultShow({
    trial,
    options,
    option,
    auth,
    user_agency,
    user_agencies_count,
    major_info,
    user_info,
    pagination,
}) {
    let first_item = Number(pagination.first_item);

    return (
        <Authenticated>
            <Head title={trial.title} />

            <BackButton href={route("trial")} title={trial.title} />

            <div className="overflow-x-auto">
                <ul className="flex items-center gap-2">
                    {options.map(({ id, title }) => {
                        return (
                            <Link
                                as="li"
                                href={route("simulation.show", [trial.id, id])}
                                className={clsx(
                                    "cursor-pointer py-2 px-4 border-b-4  border-red-800  shadow-lg rounded-lg",
                                    id === option.id
                                        ? "bg-red-900 text-white"
                                        : "bg-white text-gray-800"
                                )}
                            >
                                {title}
                            </Link>
                        );
                    })}
                </ul>
            </div>

            <div className="relative border border-gray-200 rounded-lg p-3 shadow-md">
                <div className="flex mb-2 items-center justify-between">
                    <div>
                        <span className="text-sm font-bold">
                            Peserta Simulasi {option.title}
                        </span>
                    </div>
                </div>
                <div className="overflow-hidden h-1 mb-2 text-xs flex rounded bg-red-200">
                    <div
                        style={{
                            width: `${Number(
                                (Number(major_info.count.locked) /
                                    Number(major_info.count.all)) *
                                    100
                            )}%`,
                        }}
                        className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-red-900"
                    />
                    <div
                        style={{
                            width: `${
                                Number(
                                    (Number(major_info.count.attempted) /
                                        Number(major_info.count.all)) *
                                        100
                                ) -
                                Number(
                                    (Number(major_info.count.locked) /
                                        Number(major_info.count.all)) *
                                        100
                                )
                            }%`,
                        }}
                        className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-red-600"
                    />
                </div>
                <div className="flex gap-2 items-center text-xs text-gray-400">
                    <span className="flex items-center">
                        <FaCircle className="text-red-900 mr-1" />
                        Peserta Kunci Nilai ({major_info.count.locked} /{" "}
                        {Number(
                            (Number(major_info.count.locked) /
                                Number(major_info.count.registered)) *
                                100
                        ).toFixed(1)}
                        %)
                    </span>
                    <span className="flex items-center">
                        <FaCircle className="text-red-600 mr-1" />
                        Peserta Simulasi ({major_info.count.attempted} /{" "}
                        {Number(
                            (Number(major_info.count.attempted) /
                                Number(major_info.count.registered)) *
                                100
                        ).toFixed(1)}
                        %)
                    </span>
                    <span className="flex items-center">
                        <FaCircle className="text-red-200 mr-1" />
                        Total Terdaftar ({major_info.count.registered} /{" "}
                        {major_info.count.all})
                    </span>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-200">
                    {user_agency.name}
                </h2>
                <span className="text-sm text-gray-700">
                    {option.title} - {option.description}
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
                        dari {major_info.selector_count.locked}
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

            <div className="relative">
                <div className="flex mb-2 items-center justify-between">
                    <div>
                        <span className="font-bold">
                            Pemilih {user_agency.name}
                        </span>
                    </div>
                </div>
                <div className="overflow-hidden h-2 mb-2 text-xs flex rounded bg-red-200">
                    <div
                        style={{
                            width: `${Number(
                                (Number(major_info.selector_count.locked) /
                                    Number(major_info.selector_count.all)) *
                                    100
                            )}%`,
                        }}
                        className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-red-600"
                    />
                </div>
                <div className="flex gap-2 items-center text-xs text-gray-400">
                    <span className="flex items-center">
                        <FaCircle className="text-red-600 mr-1" />
                        Peserta Kunci Nilai ({
                            major_info.selector_count.locked
                        }{" "}
                        /{" "}
                        {Number(
                            (Number(major_info.selector_count.locked) /
                                Number(major_info.selector_count.all)) *
                                100
                        ).toFixed(0)}
                        %)
                    </span>
                    <span className="flex items-center">
                        <FaCircle className="text-red-200 mr-1" />
                        Total Pemilih ({major_info.selector_count.all})
                    </span>
                </div>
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

            <div className="flex flex-row justify-between items-center">
                <div>
                    <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                        Daftar Peringkat
                    </h2>
                    <span className="text-sm text-gray-700">
                        Data pemeringkatan pemilih {user_agency.name}.
                    </span>
                </div>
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
                                <th className="p-3 text-left">Pilihan</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pagination.list.data.map((user) => {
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
                                            {first_item++}
                                        </td>
                                        <td className="p-3">{user.npm}</td>
                                        <td className="p-3 text-right">
                                            {Number(user.cum_score).toFixed(2)}
                                        </td>
                                        <td className="p-3 text-right">
                                            {Number(user.skd_score).toFixed(0)}
                                        </td>
                                        <td className="p-3 font-bold text-right">
                                            {Number(user.final_score).toFixed(
                                                2
                                            )}
                                        </td>
                                        <td className="p-3">{user.title}</td>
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
