import React from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head, Link } from "@inertiajs/inertia-react";
import { FaArrowCircleRight, FaBook } from "react-icons/fa";
import BackButton from "@/Components/BackButton";

export default function UserGpaShow({ semester: { name, courses } }) {
    return (
        <Authenticated>
            <Head title="Indeks Prestasiku" />

            <BackButton href={route("user_gpa")} title="Indeks Prestasiku" />

            <div>
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                    {name}
                </h2>
                <span className="text-sm text-gray-700">
                    Isi indeks prestasi masing-masing matkulmu di bawah ini.
                </span>
            </div>

            <div className="grid gap-4 grid-cols-2 xl:grid-cols-3">
                {courses.map(({ id, name }) => (
                    <Link
                        key={id}
                        href={route("user_gpa.show", id)}
                        className="flex flex-col gap-3 md:flex-row md:items-center text-center md:text-left p-4 bg-white rounded-xl shadow-md dark:bg-gray-800"
                    >
                        <div className="flex p-3 w-12 h-12 justify-center items-center mx-auto md:mx-0 text-red-800 bg-red-200 rounded-full dark:text-red-100 dark:bg-red-500">
                            <FaBook className="h-6 w-6" />
                        </div>
                        <div className="flex flex-col">
                            <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                                {name}
                            </p>
                        </div>
                    </Link>
                ))}
            </div>
        </Authenticated>
    );
}
