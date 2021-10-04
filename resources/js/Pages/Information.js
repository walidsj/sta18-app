import React from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head } from "@inertiajs/inertia-react";
import BackButton from "@/Components/BackButton";
import HTMLReactParser from "html-react-parser";
import { FaClock, FaFolderOpen } from "react-icons/fa";
import dayjs from "dayjs";

export default function Information({ informations }) {
    return (
        <Authenticated>
            <Head title="Informasi" />

            <BackButton title="Informasi" />

            {informations.map(({ title, label, text, created_at }) => (
                <div className="bg-white shadow-md rounded-xl p-4">
                    <h3 className="font-bold text-xl">{title}</h3>
                    <div className="flex flex-row mb-4 text-gray-700 items-center text-sm">
                        <FaClock className="mr-2" />
                        <span className="mr-6">
                            {dayjs(created_at).format("DD/MM/YYYY")}
                        </span>
                        <FaFolderOpen className="mr-2" />
                        <span className="mr-6">{label}</span>
                    </div>
                    <div className="text-sm">{HTMLReactParser(text)}</div>
                </div>
            ))}
        </Authenticated>
    );
}
