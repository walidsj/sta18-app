import React, { useEffect } from "react";
import Sidebar from "@/Components/Sidebar";
import NavLink from "@/Components/NavLink";
import Navbar from "@/Components/Navbar";
import { FaInstagram, FaTelegram } from "react-icons/fa";
import BottomNavbar from "@/Components/BottomNavbar";
import swal from "sweetalert";
import { usePage } from "@inertiajs/inertia-react";

export default function Authenticated({ children }) {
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
        <div className="min-h-screen bg-gray-100">
            <Navbar />

            <section className="flex md:flex-row flex-col gap-8 max-w-5xl pt-20 md:pt-28 pb-10 px-5 mx-auto">
                <div className="w-full md:w-1/3">
                    <Sidebar>
                        <NavLink />
                    </Sidebar>
                </div>
                <div className="flex gap-5 flex-col w-full md:w-2/3">
                    {children}
                </div>
            </section>

            <BottomNavbar />

            <footer
                className="bg-red-900 text-white rounded-t-2xl"
                style={{
                    background: "url('/images/bg.jpg')",
                    backgroundSize: "cover",
                }}
            >
                <div className="flex gap-3 flex-col max-w-5xl py-6 px-5 mx-auto">
                    <p className="text-sm">
                        Website ini dikelola oleh Tim Informasi STA '18, hak
                        cipta beberapa komponen website dimiliki oleh{" "}
                        <a className="font-bold">kontributor</a>.
                        <br />
                        Dibuat menggunakan Reactjs-Preact dan Laravel.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2 text-sm font-bold items-center w-full overflow-hidden">
                        <a
                            className="flex items-center flex-shrink-0"
                            href="https://instagram.com/sta18pknstan"
                            target="_blank"
                        >
                            <FaInstagram className="mr-1" /> @sta18pknstan
                        </a>
                        <a
                            className="flex items-center flex-shrink-0"
                            href="https://t.me/sta18pknstan"
                            target="_blank"
                        >
                            <FaTelegram className="mr-1" /> Portal Informasi STA
                            2018
                        </a>
                    </div>
                </div>
                <div className="text-xs text-center text-white pb-24 md:pb-6">
                    Versi 1.008 rev 1
                </div>
            </footer>
        </div>
    );
}
