import React from "react";
import { Head, Link } from "@inertiajs/inertia-react";
import Authenticated from "@/Layouts/Authenticated";
import BackButton from "@/Components/BackButton";
import { FaAward, FaEye, FaSignInAlt } from "react-icons/fa";
import clsx from "clsx";
import dayjs from "dayjs";
import Countdown from "react-countdown";
import Button from "@/Components/Button";

export default function Simulation({ trials }) {
    return (
        <Authenticated>
            <Head title="Simulasi" />

            <BackButton title="Simulasi" />

            <div>
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                    Daftar Simulasi
                </h2>
                <span className="text-sm text-gray-700">
                    Ikuti kesempatan simulasi yang tersedia di bawah ini.
                </span>
            </div>

            <div className="p-3 bg-yellow-200 text-xs rounded-lg border border-yellow-400">
                <strong>DISCLAIMER</strong>
                <hr className="border border-yellow-400" />
                <br />
                Perlu diingat bahwa proses dan hasil dari simulasi ini bersifat
                probable, sehingga kondisi yang tergambarkan dari hasil simulasi
                ini tidak 100% benar namun tetap bisa membantu dalam pengambilan
                keputusan ketika pengisian Survei/Polling Penempatan oleh Biro
                SDM Kementerian Keuangan.
            </div>

            <div className="grid gap-4 grid-cols-1">
                {trials.map(({ id, title, opened_at, closed_at }) => (
                    <div
                        key={id}
                        className="flex flex-row gap-3 justify-between items-center text-left p-4 bg-white rounded-xl shadow-md dark:bg-gray-800"
                    >
                        <div className="flex gap-3 items-center">
                            <div
                                className={clsx(
                                    "flex p-3 w-12 h-12 justify-center items-center mx-auto md:mx-0 rounded-full"
                                )}
                            >
                                <FaAward className="h-6 w-6" />
                            </div>
                            <div className="flex flex-col w-full">
                                <p className="font-bold text-gray-800 dark:text-gray-400">
                                    {title}
                                </p>
                                <p className="text-xs text-gray-700 dark:text-gray-200">
                                    {dayjs(new Date()) < dayjs(opened_at) && (
                                        <>
                                            <strong className="text-red-500 font-bold">
                                                BELUM BUKA
                                            </strong>
                                            . Buka dalam{" "}
                                            <Countdown
                                                date={dayjs(opened_at)}
                                                zeroPadDays={0}
                                                onComplete={() =>
                                                    window.location.reload()
                                                }
                                            />
                                        </>
                                    )}
                                    {dayjs(new Date()) >= dayjs(opened_at) &&
                                        dayjs(new Date()) <
                                            dayjs(closed_at) && (
                                            <>
                                                <strong className="text-green-500 font-bold">
                                                    BUKA
                                                </strong>
                                                . Tutup dalam{" "}
                                                <Countdown
                                                    date={dayjs(closed_at)}
                                                    zeroPadDays={0}
                                                    onComplete={() =>
                                                        window.location.reload()
                                                    }
                                                />
                                            </>
                                        )}
                                    {dayjs(new Date()) > dayjs(closed_at) && (
                                        <strong className="text-green-500 font-bold">
                                            SELESAI
                                        </strong>
                                    )}
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-3 items-center md:text-left resize-none flex-shrink-0">
                            {dayjs(new Date()) < dayjs(opened_at) && (
                                <Button disabled="disabled">
                                    <FaSignInAlt className="mr-2" /> Ikuti
                                </Button>
                            )}
                            {dayjs(new Date()) >= dayjs(opened_at) &&
                                dayjs(new Date()) < dayjs(closed_at) && (
                                    <Link href={route("trial.show", id)}>
                                        <Button>
                                            <FaSignInAlt className="mr-2" />{" "}
                                            Ikuti
                                        </Button>
                                    </Link>
                                )}
                            {dayjs(new Date()) > dayjs(closed_at) && (
                                <Link href={route("simulation.show", id)}>
                                    <Button>
                                        <FaEye className="mr-2" /> Hasil
                                    </Button>
                                </Link>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </Authenticated>
    );
}
