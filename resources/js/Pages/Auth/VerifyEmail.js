import React from "react";
import Button from "@/Components/Button";
import Guest from "@/Layouts/Guest";
import { Head, Link, useForm } from "@inertiajs/inertia-react";
import { FaSignOutAlt } from "react-icons/fa";

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm();

    const submit = (e) => {
        e.preventDefault();

        post(route("verification.send"));
    };

    return (
        <Guest>
            <Head title="Verifikasi Email" />

            <div className="mb-4 text-sm text-gray-600">
                Terima kasih sudah mendaftar! Sebelum memulai, lakukan
                verifikasi alamat email terlebih dahulu dengan klik link
                verifikasi yang sudah kami kirim. Jika kamu belum menerima
                email, kami dengan senang hati bisa mengirimnya lagi untukmu.
            </div>

            {status === "verification-link-sent" && (
                <div className="mb-4 font-medium text-sm bg-green-200 p-2 rounded-xl">
                    Link verifikasi sudah berhasil kami kirim ke alamat email
                    yang kamu daftarkan saat registrasi.
                </div>
            )}

            <form onSubmit={submit}>
                <div className="mt-4 flex items-center justify-between">
                    <Button processing={processing}>
                        Kirim Ulang Link Verifikasi
                    </Button>

                    <Link
                        href={route("logout")}
                        method="post"
                        as="button"
                        className="text-2xl text-red-900 hover:text-gray-900"
                    >
                        <FaSignOutAlt />
                    </Link>
                </div>
            </form>
        </Guest>
    );
}
