import React, { useEffect, useState } from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head, useForm } from "@inertiajs/inertia-react";
import BackButton from "@/Components/BackButton";
import Textarea from "@/Components/Textarea";
import Label from "@/Components/Label";
import Select from "@/Components/Select";
import Input from "@/Components/Input";
import Button from "@/Components/Button";
import {
    FaClock,
    FaEnvelope,
    FaEnvelopeOpen,
    FaFolderOpen,
} from "react-icons/fa";
import dayjs from "dayjs";
import clsx from "clsx";

export default function Message({ message_labels, auth, messages }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        title: "",
        text: "",
        message_label_id: "",
    });

    const onHandleChange = (event) => {
        setData(
            event.target.name,
            event.target.type === "checkbox"
                ? event.target.checked
                : event.target.value
        );
    };

    const submit = (e) => {
        e.preventDefault();

        post(route("message.store"));
        setPageOpen(1);
    };

    useEffect(() => {
        return () => {
            reset("title", "text", "message_label_id");
        };
    }, []);

    const label_options = message_labels.map(({ id, name }) => {
        return { value: id, label: name };
    });

    const [pageOpen, setPageOpen] = useState(1);

    return (
        <Authenticated>
            <Head title="Kontak Kami" />

            <BackButton title="Kontak Kami" />

            <ul className="flex items-center gap-1">
                <li
                    className={clsx(
                        "cursor-pointer py-2 px-4 border-b-4",
                        pageOpen === 1
                            ? "text-red-800 border-red-800"
                            : "border-gray-500"
                    )}
                    onClick={() => {
                        setPageOpen(1);
                        reset("title", "text", "message_label_id");
                    }}
                >
                    Kotak Pesan
                </li>
                <li
                    className={clsx(
                        "cursor-pointer py-2 px-4 border-b-4",
                        pageOpen === 2
                            ? "text-red-800 border-red-800"
                            : "border-gray-500"
                    )}
                    onClick={() => {
                        setPageOpen(2);
                        reset("title", "text", "message_label_id");
                    }}
                >
                    Tulis Pesan
                </li>
            </ul>

            {pageOpen === 1 && (
                <div className="flex gap-5 flex-col">
                    {messages.length > 0 ? (
                        messages.map(
                            ({ title, text, name, created_at, response }) => (
                                <div className="bg-white shadow-md rounded-xl p-3">
                                    <h5 className="font-bold">{title}</h5>

                                    <div className="flex flex-row mb-4 text-gray-700 items-center text-sm">
                                        <FaClock className="mr-2" />
                                        <span className="mr-4">
                                            {dayjs(created_at).format(
                                                "DD/MM/YYYY"
                                            )}
                                        </span>
                                        <FaFolderOpen className="mr-2" />
                                        <span className="mr-4">{name}</span>
                                        {!response ? (
                                            <>
                                                <FaEnvelope className="mr-2" />
                                                <span className="mr-4">
                                                    Belum Dijawab
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                <FaEnvelopeOpen className="mr-2" />
                                                <span className="mr-4">
                                                    Sudah Dijawab
                                                </span>
                                            </>
                                        )}
                                    </div>

                                    <p className="text-sm">{text}</p>

                                    {response && (
                                        <div className="p-3 mt-2 bg-green-200 text-xs rounded-lg border border-green-400">
                                            <strong>Jawaban:</strong>
                                            <br />
                                            <p>{response}</p>
                                        </div>
                                    )}
                                </div>
                            )
                        )
                    ) : (
                        <span>Tidak ada pesan darimu.</span>
                    )}
                </div>
            )}

            {pageOpen === 2 && (
                <div className="flex gap-5 flex-col">
                    <form onSubmit={submit}>
                        <div>
                            <Label
                                forInput="label"
                                value="Jenis Permasalahan"
                            />

                            <Select
                                id="label"
                                name="message_label_id"
                                value={data.message_label_id}
                                className="mt-1 block w-full"
                                handleChange={onHandleChange}
                                required
                                isError={errors?.message_label_id}
                                placeholder="Pilih Jenis..."
                                options={label_options}
                            />
                        </div>

                        <div className="mt-4">
                            <Label forInput="title">Judul Singkat</Label>

                            <Input
                                id="title"
                                type="text"
                                name="title"
                                value={data.title}
                                className="mt-1 block w-full"
                                isError={errors?.title}
                                handleChange={onHandleChange}
                                placeholder="Judul Singkat"
                                required
                            />
                        </div>

                        <div className="mt-4">
                            <Label forInput="message">Isi Permasalahan</Label>

                            <Textarea
                                id="message"
                                type="text"
                                name="text"
                                rows={3}
                                value={data.text}
                                className="mt-1 block w-full"
                                isError={errors?.text}
                                handleChange={onHandleChange}
                                required
                                placeholder="Tulis di sini..."
                            />
                        </div>

                        <div className="mt-4">
                            <Button processing={processing}>Kirim Pesan</Button>
                        </div>
                    </form>
                </div>
            )}
        </Authenticated>
    );
}
