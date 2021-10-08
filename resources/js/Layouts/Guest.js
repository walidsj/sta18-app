import React, { useEffect } from "react";
import ApplicationLogo from "@/Components/ApplicationLogo";
import { Link, usePage } from "@inertiajs/inertia-react";
import { FaTelegram, FaInstagram } from "react-icons/fa";
import swal from "sweetalert";

export default function Guest({ children }) {
    const { flash } = usePage().props;

    useEffect(() => {
        const { success, error } = flash;

        if (success) {
            swal({
                title: "Berhasil",
                text: success,
                icon: "success",
                dangerMode: true,
            });
        }
        if (error) {
            swal({
                title: "Gagal",
                text: error,
                icon: "error",
                dangerMode: true,
            });
        }
    }, [flash]);

    return (
        <div
            className="min-h-screen bg-red-900 flex flex-col sm:justify-center items-center py-6"
            style={{
                background: "url('/images/bg.jpg')",
                backgroundSize: "cover",
            }}
        >
            <div>
                <Link href="/" className="flex items-center gap-2 text-white">
                    <ApplicationLogo className="fill-current text-white w-16 h-16 rounded-full" />
                    <div>
                        <h1 className="text-xl font-serif font-extrabold">
                            STA '18
                        </h1>
                        <h2 className="text-xs">STAN Tahun Angkatan 2018</h2>
                    </div>
                </Link>
            </div>

            <div className="w-full sm:max-w-md mt-6 px-6 py-4 bg-white shadow-xl overflow-hidden sm:rounded-xl">
                {children}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 text-sm font-bold text-white items-center justify-center w-full sm:max-w-md mt-3 px-6 py-4 overflow-hidden">
                <a
                    className="flex items-center"
                    href="https://instagram.com/sta18pknstan"
                    target="_blank"
                >
                    <FaInstagram className="mr-1" /> @sta18pknstan
                </a>
                <a
                    className="flex items-center"
                    href="https://t.me/sta18pknstan"
                    target="_blank"
                >
                    <FaTelegram className="mr-1" /> Portal Informasi STA 2018
                </a>
            </div>

            <div className="text-xs text-center text-white">
                Versi 1.008 rev 1
            </div>
        </div>
    );
}
