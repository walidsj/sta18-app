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

export default function ResultShow({ trial, options, user_agencies_count }) {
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

            <div className="overflow-x-auto">
                <ul className="flex items-center gap-2">
                    {options.map(({ title }) => {
                        return (
                            <li
                                className={clsx(
                                    "cursor-pointer py-2 px-4 border-b-4 text-gray-800 border-red-800 bg-white shadow-lg rounded-lg"
                                )}
                            >
                                {title}
                            </li>
                        );
                    })}
                </ul>
            </div>

            <div>
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                    Pemilihan Instansi
                </h2>
                <span className="text-sm text-gray-700">
                    Isi instansi pilihanmu di bawah ini.
                </span>
            </div>
        </Authenticated>
    );
}
