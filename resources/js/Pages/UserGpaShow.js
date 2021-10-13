import React from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head, Link, useForm } from "@inertiajs/inertia-react";
import { FaBook, FaEdit, FaLock, FaSave } from "react-icons/fa";
import BackButton from "@/Components/BackButton";
import Select from "@/Components/Select";
import Button from "@/Components/Button";
import clsx from "clsx";
import { Inertia } from "@inertiajs/inertia";
import swal from "sweetalert";

export default function UserGpaShow({ semester, courses, gpas, auth }) {
    const { data, setData, post, processing, errors, reset } = useForm();

    const submit = (e) => {
        e.preventDefault();

        post(route("user_gpa.store"));
    };

    const handleLockData = async () => {
        const confirm = await swal({
            title: "Yakin akan kunci data?",
            text: "Data yang sudah dikunci tidak bisa diubah lagi.",
            icon: "warning",
            dangerMode: true,
            buttons: true,
        });

        if (confirm) {
            Inertia.visit(route("user_gpa.lock", semester.id), {
                method: "post",
            });
        }
    };

    const gpa_options = gpas.map(({ id, name }) => {
        return { value: id, label: name };
    });

    const semester_gpa = () => {
        const score_user_sum = courses
            .map(({ credit, user_gpa }) => {
                return Number(user_gpa?.gpa.score) * Number(credit);
            })
            .reduce((a, b) => a + b, 0);

        const credit_user_sum = courses
            .map(({ credit }) => {
                return Number(credit);
            })
            .reduce((a, b) => a + b, 0);

        return Number(score_user_sum / credit_user_sum)
            .toFixed(3)
            .toString()
            .substring(0, 4);
    };

    return (
        <Authenticated>
            <Head title="Indeks Prestasiku" />

            <BackButton href={route("user_gpa")} title="Indeks Prestasiku" />

            <div>
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                    {semester.name}
                </h2>
                <span className="text-sm text-gray-700">
                    Isi indeks prestasi masing-masing matkulmu di bawah ini.
                </span>
            </div>

            {semester.courses_count > semester.user_gpas_count && (
                <div className="px-6 py-3 bg-yellow-200 text-xs rounded-lg border border-yellow-400">
                    <ol className="list-decimal">
                        <li className="list-item">
                            Pengisian indeks prestasi per matkul{" "}
                            <strong>
                                tidak bisa diubah jika sudah dikunci data
                            </strong>
                            , sehingga pastikan data indeks prestasi yang kamu
                            isi <strong>sudah benar dan final</strong>.
                        </li>
                        <li className="list-item">
                            Tombol "Kunci Data" akan muncul jika semua indeks
                            prestasi matkul dalam semester ini telah diisi.
                        </li>
                        <li className="list-item">
                            Kamu boleh klik tombol "Simpan Data" meskipun belum
                            semua matkul terisi.
                            <br />
                            <strong>Contoh kasus:</strong> Lupa indeks prestasi
                            salah satu matkul, silakan kosongi dan dapat kamu
                            isi di kesempatan selanjutnya.
                        </li>
                    </ol>
                </div>
            )}

            {semester.courses_count === semester.user_gpas_count && (
                <>
                    <div className="p-3 bg-blue-200 text-xs rounded-lg border border-blue-400">
                        <strong>Indeks Prestasi Semester:</strong>{" "}
                        {semester_gpa()}
                        <br />
                        <strong>Jumlah Mata Kuliah:</strong>{" "}
                        {semester.courses_count} Mata Kuliah
                    </div>

                    {semester.courses_count !==
                        semester.locked_user_gpas_count && (
                        <div className="p-3 bg-yellow-200 text-xs rounded-lg border border-yellow-400">
                            Tekan tombol "Kunci Data" jika kamu yakin bahwa data
                            sudah benar.
                        </div>
                    )}
                </>
            )}

            {semester.courses_count === semester.locked_user_gpas_count && (
                <div className="p-3 flex flex-row gap-2 items-center bg-green-200 text-xs rounded-lg border border-green-400">
                    <FaLock />
                    Data indeks prestasi kamu di semester ini sudah dikunci.
                </div>
            )}

            <form className="flex flex-col gap-4" onSubmit={submit}>
                <div className="grid gap-4 grid-cols-1">
                    {courses.map(
                        ({ id, semester_id, name, user_gpa, credit }) => (
                            <div
                                key={id}
                                className="flex justify-between items-center p-4 bg-white rounded-xl shadow-md dark:bg-gray-800"
                            >
                                <div className="flex gap-3 items-center md:text-left">
                                    <div
                                        className={clsx(
                                            "p-3 w-12 h-12 justify-center items-center md:mx-0  rounded-full dark:text-red-100 dark:bg-red-500",
                                            user_gpa
                                                ? "text-green-800 bg-green-200"
                                                : "text-red-800 bg-red-200"
                                        )}
                                    >
                                        <FaBook className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-gray-600 dark:text-gray-400">
                                            {name}
                                        </p>
                                        <span className="text-sm text-gray-400">
                                            Kode: {id}, SKS: {credit}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex gap-3 items-center md:text-left resize-none flex-shrink-0">
                                    {!user_gpa ? (
                                        <Select
                                            name={id}
                                            className="mt-1 block w-full"
                                            handleChange={(e) =>
                                                setData(e.target.name, {
                                                    user_id: auth.user.id,
                                                    course_id: id,
                                                    semester_id: semester_id,
                                                    gpa_id: e.target.value,
                                                })
                                            }
                                            required
                                            isError={errors?.major_id}
                                            placeholder="Pilih..."
                                            options={gpa_options}
                                        />
                                    ) : (
                                        <div className="flex gap-2 flex-row items-center">
                                            <span className="text-2xl text-gray-600 font-bold opacity-70">
                                                {user_gpa.gpa.name}
                                            </span>
                                            {!user_gpa.locked && (
                                                <Link
                                                    as="button"
                                                    href={route(
                                                        "user_gpa.edit",
                                                        user_gpa.id
                                                    )}
                                                >
                                                    <FaEdit className="text-yellow-500" />
                                                </Link>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )
                    )}
                </div>

                {semester.courses_count !== semester.user_gpas_count && (
                    <div>
                        <Button type="submit" processing={processing}>
                            <FaSave className="mr-2" /> Simpan Data
                        </Button>
                    </div>
                )}

                {semester.courses_count !== semester.locked_user_gpas_count &&
                    semester.courses_count === semester.user_gpas_count && (
                        <div>
                            <Button
                                type="button"
                                onClick={() => handleLockData()}
                            >
                                <FaLock className="mr-2" /> Kunci Data
                            </Button>
                        </div>
                    )}
            </form>
        </Authenticated>
    );
}
