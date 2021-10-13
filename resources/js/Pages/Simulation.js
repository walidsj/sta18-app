import React from "react";
import { Head } from "@inertiajs/inertia-react";
import Authenticated from "@/Layouts/Authenticated";
import BackButton from "@/Components/BackButton";

export default function Simulation() {
    return (
        <Authenticated>
            <Head title="Coming Soon" />

            <BackButton title="Simulasi" />

            <div>
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                    Pemilihan Instansi
                </h2>
                <span className="text-sm text-gray-700">
                    Isi instansi pilihanmu di bawah ini.
                </span>
            </div>

            <div className="px-6 py-3 bg-yellow-200 text-xs rounded-lg border border-yellow-400">
                Data peserta simulasi yang sudah dikunci kurang dari 90%.
            </div>
        </Authenticated>
    );
}
