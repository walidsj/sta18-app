import React, { useEffect } from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head, Link, useForm } from "@inertiajs/inertia-react";
import { FaBook, FaEdit, FaLock, FaSave } from "react-icons/fa";
import BackButton from "@/Components/BackButton";
import Select from "@/Components/Select";
import Button from "@/Components/Button";
import clsx from "clsx";

export default function UserGpaEdit({ user_gpa, gpas }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        gpa_id: user_gpa.gpa_id || "",
        _method: "PUT",
    });

    const submit = (e) => {
        e.preventDefault();

        post(route("user_gpa.update", user_gpa.id));
    };

    const gpa_options = gpas.map(({ id, name }) => {
        return { value: id, label: name };
    });

    return (
        <Authenticated>
            <Head title="Indeks Prestasiku" />

            <BackButton
                href={route("user_gpa.show", user_gpa.semester_id)}
                title="Indeks Prestasiku"
            />

            <div>
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                    {user_gpa.course.name}
                </h2>
                <span className="text-sm text-gray-700">
                    Kode: {user_gpa.course.id}
                </span>
            </div>

            <form
                className="flex flex-col gap-4 p-4 bg-white rounded-xl shadow-md dark:bg-gray-800"
                onSubmit={submit}
            >
                <Select
                    name="gpa_id"
                    value={data?.gpa_id}
                    className="mt-1 block w-full"
                    handleChange={(e) => setData(e.target.name, e.target.value)}
                    required
                    isError={errors?.gpa_id}
                    placeholder="Pilih..."
                    options={gpa_options}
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
