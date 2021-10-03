import React from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head, Link, useForm } from "@inertiajs/inertia-react";
import { FaEdit, FaLock, FaSave } from "react-icons/fa";
import BackButton from "@/Components/BackButton";
import Button from "@/Components/Button";
import Input from "@/Components/Input";
import swal from "sweetalert";
import { Inertia } from "@inertiajs/inertia";

export default function UserSkd({ auth, user_skd }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        user_id: auth.user.id,
        score: user_skd?.score || "",
    });

    const handleLockData = async () => {
        const confirm = await swal({
            title: "Yakin akan kunci data?",
            text: "Data yang sudah dikunci tidak bisa diubah lagi.",
            icon: "warning",
            dangerMode: true,
            buttons: true,
        });

        if (confirm) {
            Inertia.visit(route("user_skd.lock", user_skd.id), {
                method: "post",
            });
        }
    };

    const submit = (e) => {
        e.preventDefault();

        post(route("user_skd.store"));
    };

    return (
        <Authenticated>
            <Head title="Indeks Prestasiku" />

            <BackButton href={route("user_gpa")} title="Nilai SKD-ku" />

            <div>
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                    Seleksi Kompetensi Dasar
                </h2>
                <span className="text-sm text-gray-700">
                    Isi nilai Seleksi Kompetensi Dasar kamu di bawah ini.
                </span>
            </div>

            {!user_skd && (
                <div className="px-6 py-3 bg-yellow-200 text-xs rounded-lg border border-yellow-400">
                    <ol className="list-decimal">
                        <li className="list-item">
                            Pengisian nilai SKD{" "}
                            <strong>
                                tidak bisa diubah jika sudah dikunci data
                            </strong>
                            , sehingga pastikan data SKD yang kamu isi{" "}
                            <strong>sudah benar dan final</strong>.
                        </li>
                        <li className="list-item">
                            Tombol "Kunci Data" akan muncul jika nilai SKD telah
                            diisi.
                        </li>
                    </ol>
                </div>
            )}

            {user_skd && (
                <>
                    {user_skd.locked ? (
                        <div className="p-3 flex flex-row gap-2 items-center bg-green-200 text-xs rounded-lg border border-green-400">
                            <FaLock />
                            Data nilai Seleksi Kompetensi Dasar kamu sudah
                            dikunci.
                        </div>
                    ) : (
                        <div className="p-3 bg-yellow-200 text-xs rounded-lg border border-yellow-400">
                            Tekan tombol "Kunci Data" jika kamu yakin bahwa data
                            sudah benar.
                        </div>
                    )}
                </>
            )}

            <form className="flex flex-col gap-4" onSubmit={submit}>
                <div className="flex justify-between items-center gap-4 p-4 bg-white rounded-xl shadow-md dark:bg-gray-800 ">
                    {!user_skd ? (
                        <Input
                            id="score"
                            type="number"
                            name="score"
                            value={data.score}
                            className="mt-1 block w-full"
                            autoComplete="score"
                            isError={errors?.score}
                            handleChange={(e) =>
                                setData("score", e.target.value)
                            }
                            placeholder="Nilai SKD"
                            required
                        />
                    ) : (
                        <>
                            <span className="text-2xl text-gray-600 font-bold opacity-70">
                                {user_skd.score}
                            </span>
                            {!user_skd.locked && (
                                <Link
                                    as="button"
                                    href={route("user_skd.edit", user_skd.id)}
                                >
                                    <FaEdit className="text-yellow-500" />
                                </Link>
                            )}
                        </>
                    )}
                </div>

                {!user_skd && (
                    <div>
                        <Button type="submit" processing={processing}>
                            <FaSave className="mr-2" /> Simpan Data
                        </Button>
                    </div>
                )}

                {user_skd && !user_skd.locked && (
                    <div>
                        <Button type="button" onClick={() => handleLockData()}>
                            <FaLock className="mr-2" /> Kunci Data
                        </Button>
                    </div>
                )}
            </form>
        </Authenticated>
    );
}
