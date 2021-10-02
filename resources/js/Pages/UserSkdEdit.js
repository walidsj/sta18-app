import React from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head, useForm } from "@inertiajs/inertia-react";
import { FaSave } from "react-icons/fa";
import BackButton from "@/Components/BackButton";
import Button from "@/Components/Button";
import Input from "@/Components/Input";

export default function UserSkd({ auth, user_skd }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        score: user_skd.score || "",
        _method: "PUT",
    });

    const submit = (e) => {
        e.preventDefault();

        post(route("user_skd.update", user_skd.id));
    };

    return (
        <Authenticated>
            <Head title="Indeks Prestasiku" />

            <BackButton href={route("user_skd")} title="Nilai SKD-ku" />

            <div>
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                    Seleksi Kompetensi Dasar
                </h2>
                <span className="text-sm text-gray-700">
                    Isi nilai Seleksi Kompetensi Dasar kamu di bawah ini.
                </span>
            </div>

            <form
                className="flex flex-col gap-4 p-4 bg-white rounded-xl shadow-md dark:bg-gray-800"
                onSubmit={submit}
            >
                <Input
                    id="score"
                    type="number"
                    name="score"
                    value={data.score}
                    className="mt-1 block w-full"
                    autoComplete="score"
                    isError={errors?.score}
                    handleChange={(e) => setData("score", e.target.value)}
                    placeholder="Nilai SKD"
                    required
                />

                <div>
                    <Button type="submit" processing={processing}>
                        <FaSave className="mr-2" /> Simpan Data
                    </Button>
                </div>
            </form>
        </Authenticated>
    );
}
