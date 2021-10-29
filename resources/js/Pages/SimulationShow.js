import React from "react";
import { Head, Link } from "@inertiajs/inertia-react";
import Authenticated from "@/Layouts/Authenticated";
import BackButton from "@/Components/BackButton";
import { FaBuilding, FaLock } from "react-icons/fa";
import clsx from "clsx";
import { Fragment } from "react";
import Button from "@/Components/Button";
import { Inertia } from "@inertiajs/inertia";
import swal from "sweetalert";
import Countdown from "react-countdown";
import dayjs from "dayjs";

export default function SimulationShow({
    trial,
    options,
    user_agencies_count,
}) {
    const locked_count = options
        .map(({ locked }) => {
            return locked;
        })
        .reduce((a, b) => a + b, 0);

    const handleLockData = async () => {
        const confirm = await swal({
            title: "Yakin akan kunci data?",
            text: "Data yang sudah dikunci tidak bisa diubah lagi.",
            icon: "warning",
            dangerMode: true,
            buttons: true,
        });

        if (confirm) {
            Inertia.visit(route("user_agency.lock", trial.id), {
                method: "post",
            });
        }
    };

    return (
        <Authenticated>
            <Head title={trial.title} />

            <BackButton href={route("trial")} title={trial.title} />

            {locked_count !== options.length && (
                <div>
                    <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                        Pemilihan Instansi
                    </h2>
                    <span className="text-sm text-gray-700">
                        Isi instansi pilihanmu di bawah ini.
                    </span>
                </div>
            )}

            {locked_count !== options.length &&
                user_agencies_count !== options.length && (
                    <div className="p-3 bg-yellow-200 text-xs rounded-lg border border-yellow-400">
                        Tombol "Kunci Data" akan muncul jika semua pilihan telah
                        diisi.
                        <br />
                        <strong>
                            Segera isi dan kunci sebelum{" "}
                            <Countdown date={dayjs(trial.closed_at)} />
                        </strong>
                    </div>
                )}

            {locked_count !== options.length &&
                user_agencies_count === options.length && (
                    <div className="p-3 bg-yellow-200 text-xs rounded-lg border border-yellow-400">
                        Tekan tombol "Kunci Data" jika kamu yakin bahwa data
                        sudah benar.
                        <br />
                        <strong>
                            Segera kunci sebelum{" "}
                            <Countdown date={dayjs(trial.closed_at)} />
                        </strong>
                    </div>
                )}

            {locked_count === options.length && (
                <div className="p-3 bg-green-200 text-xs rounded-lg border border-green-400">
                    Terima kasih sudah berpartisipasi dalam {trial.title},
                    Garuda-Garudi!
                    <br />
                    <strong>
                        Hasil simulasi akan keluar pada{" "}
                        {dayjs(trial.closed_at).format("DD-MM-YYYY HH:mm")}
                    </strong>
                </div>
            )}

            {options.map(({ id, title, user_type, agency_name, locked }) => (
                <Link
                    key={id}
                    href={route("trial_option.show", id)}
                    className="flex flex-row gap-3 items-center text-left p-4 bg-white rounded-xl shadow-md dark:bg-gray-800"
                >
                    <div
                        className={clsx(
                            "flex p-3 w-15 h-15 justify-center items-center mx-auto md:mx-0 rounded-full",
                            agency_name
                                ? "text-green-800 bg-green-200"
                                : "text-red-800 bg-red-200"
                        )}
                    >
                        <FaBuilding className="h-8 w-8" />
                    </div>
                    <div className="flex flex-col w-full">
                        <p className="text-sm font-semibold text-gray-800 dark:text-gray-300">
                            {title}
                        </p>
                        <p className="text-xs font-medium text-gray-600 dark:text-gray-400">
                            {user_type.name}
                        </p>
                        <p
                            className={clsx(
                                "font-bold mt-1",
                                agency_name
                                    ? "text-gray-800 dark:text-gray-300"
                                    : "text-red-500"
                            )}
                        >
                            {agency_name || "Belum Dipilih"}
                        </p>
                    </div>
                    {locked !== null && locked > 0 && (
                        <div className="self-end justify-self-end text-xs text-gray-400 dark:text-gray-700 text-right">
                            <FaLock />
                        </div>
                    )}
                </Link>
            ))}

            {options.length < 1 && <span>Tidak ada pilihan.</span>}

            {locked_count !== options.length &&
                user_agencies_count === options.length && (
                    <div>
                        <Button type="button" onClick={() => handleLockData()}>
                            <FaLock className="mr-2" /> Kunci Data
                        </Button>
                    </div>
                )}
        </Authenticated>
    );
}
