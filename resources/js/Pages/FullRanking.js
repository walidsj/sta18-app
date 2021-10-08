import React, { useEffect, useState } from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head } from "@inertiajs/inertia-react";
import BackButton from "@/Components/BackButton";
import _, { pickBy } from "lodash";
import clsx from "clsx";
import { FaCircle } from "react-icons/fa";
import { usePrevious } from "react-use";
import Select from "@/Components/Select";
import Label from "@/Components/Label";
import { Inertia } from "@inertiajs/inertia";

export default function FullRanking({ auth, ranking, major_info, filters }) {
    let i = 1;

    const user_rank = (id) => {
        return (
            Number(
                ranking.findIndex(function (user) {
                    return user.id == id;
                })
            ) + 1
        );
    };

    const [values, setValues] = useState({
        order_by: filters.order_by || "",
    });

    const prevValues = usePrevious(values);

    useEffect(() => {
        if (prevValues) {
            const query = Object.keys(pickBy(values)).length
                ? pickBy(values)
                : {};
            Inertia.get(route(route().current()), query, {
                replace: true,
                preserveState: true,
            });
        }
    }, [values]);

    function onHandleChange(e) {
        const key = e.target.name;
        const value = e.target.value;

        setValues((values) => ({
            ...values,
            [key]: value,
        }));
    }

    console.log(ranking);

    return (
        <Authenticated>
            <Head title="Semua Peringkat" />

            <BackButton href={route("ranking")} title="Semua Peringkat" />

            <div className="relative">
                <div className="flex mb-2 items-center justify-between">
                    <div>
                        <span className="font-bold">Data Masuk</span>
                    </div>
                    <div className="text-right">
                        <span className="text-xs font-semibold inline-block">
                            {Number(
                                (major_info.count.locked /
                                    major_info.count.all) *
                                    100
                            ).toFixed(0)}
                            %
                        </span>
                    </div>
                </div>
                <div className="overflow-hidden h-2 mb-2 text-xs flex rounded bg-red-200">
                    <div
                        style={{
                            width: `${Number(
                                (major_info.count.locked /
                                    major_info.count.all) *
                                    100
                            )}%`,
                        }}
                        className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-red-900"
                    />
                    <div
                        style={{
                            width: `${Number(
                                (major_info.count.registered /
                                    major_info.count.all -
                                    major_info.count.locked /
                                        major_info.count.all) *
                                    100
                            )}%`,
                        }}
                        className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-red-600"
                    />
                </div>
                <div className="flex gap-2 items-center text-xs text-gray-400">
                    <span className="flex items-center">
                        <FaCircle className="text-red-900 mr-1" />
                        Data Terkunci ({major_info.count.locked} /{" "}
                        {Number(
                            (major_info.count.locked / major_info.count.all) *
                                100
                        ).toFixed(0)}
                        %)
                    </span>
                    <span className="flex items-center">
                        <FaCircle className="text-red-600 mr-1" />
                        Data Terdaftar ({major_info.count.registered} /{" "}
                        {Number(
                            (major_info.count.registered /
                                major_info.count.all) *
                                100
                        ).toFixed(0)}
                        %)
                    </span>
                    <span className="flex items-center">
                        <FaCircle className="text-red-200 mr-1" />
                        Total Mahasiswa ({major_info.count.all})
                    </span>
                </div>
            </div>

            <div className="flex flex-row justify-between items-center">
                <div>
                    <Label forInput="order_by" value="Peringkat Berdasarkan:" />

                    <Select
                        id="order_by"
                        name="order_by"
                        value={values.order_by}
                        className="mt-1 block w-full"
                        autoComplete="order_by"
                        handleChange={onHandleChange}
                        options={[
                            { value: "", label: "Nilai Akhir" },
                            { value: "cum", label: "Nilai IPK" },
                            { value: "skd", label: "Nilai SKD" },
                        ]}
                    />
                </div>

                <div className="flex flex-row gap-3 items-center justify-between p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
                    <div className="flex flex-rowitems-center">
                        <img
                            src={`https://ui-avatars.com/api/?name=${auth.user.name}&color=7F9CF5&background=EBF4FF`}
                            alt={auth.user.name}
                            className="object-cover w-10 h-10 rounded-full"
                        />
                    </div>
                    <div className="flex flex-col border-r border-gray-300 pr-3">
                        <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                            Peringkat
                        </p>
                        <p className="text-sm text-gray-700 dark:text-gray-200">
                            <strong>{user_rank(auth.user.id)}</strong> dari{" "}
                            {ranking.length}
                        </p>
                    </div>
                    <div className="flex flex-col">
                        <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                            Top
                        </p>
                        <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                            {Number(
                                (user_rank(auth.user.id) / ranking.length) * 100
                            ).toFixed(0)}
                            %
                        </p>
                    </div>
                </div>
            </div>

            <div className="p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
                <div className="overflow-auto lg:overflow-visible ">
                    <table className="table text-sm w-full">
                        <thead className="border-b border-gray-200">
                            <tr>
                                <th className="p-3">No.</th>
                                <th className="p-3 text-left">NPM</th>
                                <th className="p-3 text-left">
                                    IPK <span className="text-xs">(60%)</span>
                                </th>
                                <th className="p-3 text-left">
                                    SKD <span className="text-xs">(40%)</span>
                                </th>
                                <th className="p-3 text-left">Nilai Akhir</th>
                            </tr>
                        </thead>
                        <tbody>
                            {ranking.map((user) => {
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
                                            {i++}
                                        </td>
                                        <td className="p-3">
                                            {user.npm}{" "}
                                            {user.id === auth.user.id && "(me)"}
                                        </td>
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
        </Authenticated>
    );
}
