import React from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head } from "@inertiajs/inertia-react";
import BackButton from "@/Components/BackButton";

export default function Ranking({ user, user_gpas, user_skd, users }) {
    console.log(users);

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

        return Number(score_user_sum / credit_user_sum).toFixed(2);
    };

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
                        src={`https://ui-avatars.com/api/?name=${user.name}&color=7F9CF5&background=EBF4FF`}
                        alt={user.name}
                        className="object-cover w-16 h-16 rounded-full"
                    />
                    <div className="flex flex-col">
                        <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                            {user.name}
                        </p>
                        <p className="text-lg font-bold text-gray-700 dark:text-gray-200">
                            {user.npm}
                        </p>
                        <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                            {user.major.name}
                        </p>
                    </div>
                </div>
                <div className="flex flex-col">
                    <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                        Peringkat
                    </p>
                    <p className="text-2xl font-bold text-gray-700 dark:text-gray-200">
                        120
                    </p>
                    <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                        dari 242
                    </p>
                </div>
            </div>

            <div className="grid gap-4 grid-cols-3 items-center p-4 bg-white rounded-xl shadow-md dark:bg-gray-800">
                <div className="flex flex-col gap-1 text-left">
                    <h5 className="text-xs">Indeks Prestasi Kumulatif</h5>
                    <span className="text-2xl font-bold text-gray-700">
                        {cummulative_gpa()}
                    </span>
                </div>
                <div className="flex flex-col gap-1 text-left">
                    <h5 className="text-xs">Seleksi Kompetensi Dasar</h5>
                    <span className="text-2xl font-bold text-gray-700">
                        {Number(user_skd?.score)}
                    </span>
                </div>
                <div className="flex flex-col gap-1 text-left">
                    <h5 className="text-xs">Nilai Akhir</h5>
                    <span className="text-2xl font-bold text-gray-700">
                        {Number(
                            ((Number(user_skd?.score) / 500) * (40 / 100) +
                                (Number(cummulative_gpa()) / 4) * (60 / 100)) *
                                100
                        ).toFixed(2)}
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
                Indeks Prestasi Kumulatif
                <div className="grid gap-4 grid-cols-3 items-center">
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Nilai Minimal</h5>
                        <span className="text-2xl font-bold text-gray-700">
                            {cummulative_gpa()}
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Nilai Maksimal</h5>
                        <span className="text-2xl font-bold text-gray-700">
                            {Number(user_skd?.score)}
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Rata-rata</h5>
                        <span className="text-2xl font-bold text-gray-700">
                            {Number(
                                ((Number(user_skd?.score) / 500) * (40 / 100) +
                                    (Number(cummulative_gpa()) / 4) *
                                        (60 / 100)) *
                                    100
                            ).toFixed(2)}
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-3 p-4 text-gray-800 bg-white rounded-xl shadow-md dark:bg-gray-800">
                Seleksi Kompetensi Dasar
                <div className="grid gap-4 grid-cols-3 items-center">
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Nilai Minimal</h5>
                        <span className="text-2xl font-bold text-gray-700">
                            {cummulative_gpa()}
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Nilai Maksimal</h5>
                        <span className="text-2xl font-bold text-gray-700">
                            {Number(user_skd?.score)}
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Rata-rata</h5>
                        <span className="text-2xl font-bold text-gray-700">
                            {Number(
                                ((Number(user_skd?.score) / 500) * (40 / 100) +
                                    (Number(cummulative_gpa()) / 4) *
                                        (60 / 100)) *
                                    100
                            ).toFixed(2)}
                        </span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-3 p-4 text-gray-800 bg-white rounded-xl shadow-md dark:bg-gray-800">
                Nilai Akhir
                <div className="grid gap-4 grid-cols-3 items-center">
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Nilai Minimal</h5>
                        <span className="text-2xl font-bold text-gray-700">
                            {cummulative_gpa()}
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Nilai Maksimal</h5>
                        <span className="text-2xl font-bold text-gray-700">
                            {Number(user_skd?.score)}
                        </span>
                    </div>
                    <div className="flex flex-col gap-1 text-left">
                        <h5 className="text-xs">Rata-rata</h5>
                        <span className="text-2xl font-bold text-gray-700">
                            {Number(
                                ((Number(user_skd?.score) / 500) * (40 / 100) +
                                    (Number(cummulative_gpa()) / 4) *
                                        (60 / 100)) *
                                    100
                            ).toFixed(2)}
                        </span>
                    </div>
                </div>
            </div>
        </Authenticated>
    );
}
