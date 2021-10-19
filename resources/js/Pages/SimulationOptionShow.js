import React, { useState } from "react";
import { Head, Link, useForm } from "@inertiajs/inertia-react";
import Authenticated from "@/Layouts/Authenticated";
import BackButton from "@/Components/BackButton";
import { FaBuilding, FaEdit, FaLock, FaSave } from "react-icons/fa";
import clsx from "clsx";
import { Fragment } from "react";
import Button from "@/Components/Button";
import Label from "@/Components/Label";
import Select from "@/Components/Select";
import swal from "sweetalert";

export default function SimulationOptionShow({ option, agencies, auth }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        user_id: auth.user.id,
        trial_id: option.trial_id,
        trial_option_id: option.id,
        agency_id: option.agency_id || "",
    });

    const [isSaved, setIsSaved] = useState(option.agency_id ? true : false);

    const handleEdit = async () => {
        const confirm = await swal({
            title: "Yakin ubah data?",
            text: `Kamu bisa memilih kembali instansi yang kamu inginkan`,
            icon: "warning",
            dangerMode: true,
            buttons: true,
        });

        if (confirm) setIsSaved(false);
    };

    const submit = async (e) => {
        e.preventDefault();

        const confirm = await swal({
            title: "Yakin memilih ini?",
            text: `${option.title}: ${
                agencies.filter((agency) => {
                    return agency.id == data.agency_id;
                })[0].name
            }`,
            icon: "warning",
            dangerMode: true,
            buttons: true,
        });

        if (confirm) post(route("user_agency.store"));
    };

    return (
        <Authenticated>
            <Head title={option.trial.title} />

            <BackButton
                href={route("trial.show", option.trial_id)}
                title={option.trial.title}
            />

            <div>
                <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                    {option.title}
                </h2>
                <span className="text-sm text-gray-700">
                    {option.description}
                </span>
            </div>

            <form className="flex flex-col gap-4" onSubmit={submit}>
                <div className="flex flex-col gap-4 p-4 bg-white rounded-xl shadow-md dark:bg-gray-800 ">
                    <Label forInput="agency_id">{option.user_type.name}</Label>

                    {!isSaved && (
                        <Select
                            id="agency_id"
                            name="agency_id"
                            className="mt-1 block w-full"
                            handleChange={(e) =>
                                setData(e.target.name, e.target.value)
                            }
                            value={data?.agency_id}
                            required
                            isError={errors?.agency_id}
                            placeholder="Pilih Instansi..."
                            options={agencies.map(({ agency_id, name }) => {
                                return { value: agency_id, label: name };
                            })}
                        />
                    )}

                    {isSaved && option.agency_name}
                </div>

                {!isSaved && (
                    <div>
                        <Button type="submit" processing={processing}>
                            <FaSave className="mr-2" /> Simpan Data
                        </Button>
                    </div>
                )}
            </form>

            {isSaved && (
                <div>
                    <Button type="button" onClick={() => handleEdit()}>
                        <FaEdit className="mr-2" /> Ubah Data
                    </Button>
                </div>
            )}
        </Authenticated>
    );
}
