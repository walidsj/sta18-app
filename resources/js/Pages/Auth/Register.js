import React, { useEffect, useState } from "react";
import Button from "@/Components/Button";
import Guest from "@/Layouts/Guest";
import Input from "@/Components/Input";
import Label from "@/Components/Label";
import { Head, Link, useForm, usePage } from "@inertiajs/inertia-react";
import Select from "@/Components/Select";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Register({ user_types, user_bios }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token: user_bios.token || "",
        password: "",
        password_confirmation: "",
        user_type_id: "",
    });

    const [passwordShow, setPasswordShow] = useState(false);
    const [passwordConShow, setPasswordConShow] = useState(false);

    useEffect(() => {
        return () => {
            reset("password", "password_confirmation");
        };
    }, []);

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

        post(route("register.identity.store"));
    };

    const utype_options = user_types.map(({ id, name }) => {
        return { value: id, label: name };
    });

    return (
        <Guest>
            <Head title="Daftar Akun" />

            <div className="mb-3">
                <h1 className="text-2xl font-bold">Daftar Akun</h1>
                <h2>Lanjutkan proses pendaftaran kamu, ya!</h2>
            </div>

            <hr className="border-gray-200 mb-5" />

            <div className="p-3 bg-yellow-200 text-xs rounded-lg border border-yellow-400">
                Laporkan kepada kami jika terdapat ketidaksesuaian biodata.
            </div>

            <form onSubmit={submit}>
                <div className="mt-4">
                    <div className="flex flex-row gap-3 items-center">
                        <img
                            src={`https://ui-avatars.com/api/?name=${user_bios.name}&color=7F9CF5&background=EBF4FF`}
                            alt={user_bios.name}
                            className="object-cover w-16 h-16 rounded-full"
                        />
                        <div className="flex flex-col">
                            <p className="font-bold dark:text-gray-400">
                                {user_bios.name}
                            </p>
                            <p className="text-sm text-gray-700 dark:text-gray-200">
                                {user_bios.email}
                            </p>
                            <p className="text-xs text-gray-600 dark:text-gray-400">
                                {user_bios.major_name} - {user_bios.npm}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="mt-4">
                    <Label forInput="password" value="Kata Sandi" />

                    <Input
                        id="password"
                        type={passwordShow ? "text" : "password"}
                        name="password"
                        value={data.password}
                        className="mt-1 block w-full"
                        autoComplete="password"
                        isError={errors?.password}
                        handleChange={onHandleChange}
                        required
                        placeholder="Kata Sandi"
                    >
                        <button
                            onClick={() => setPasswordShow(!passwordShow)}
                            type="button"
                            className="absolute h-full pt-1 inset-y-0 right-0 pr-3 flex items-center leading-5 text-xl text-gray-400"
                        >
                            {passwordShow ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </Input>
                </div>

                <div className="mt-4">
                    <Label
                        forInput="password_confirmation"
                        value="Ulangi Kata Sandi"
                    />

                    <Input
                        id="password_confirmation"
                        type={passwordConShow ? "text" : "password"}
                        name="password_confirmation"
                        value={data.password_confirmation}
                        className="mt-1 block w-full"
                        isError={errors?.password_confirmation}
                        handleChange={onHandleChange}
                        required
                        placeholder="Ulangi Kata Sandi"
                    >
                        <button
                            onClick={() => setPasswordConShow(!passwordConShow)}
                            type="button"
                            className="absolute h-full pt-1 inset-y-0 right-0 pr-3 flex items-center leading-5 text-xl text-gray-400"
                        >
                            {passwordConShow ? <FaEyeSlash /> : <FaEye />}
                        </button>
                    </Input>
                </div>

                <div className="mt-4">
                    <Label forInput="user_type_id" value="Status" />

                    <Select
                        id="user_type_id"
                        name="user_type_id"
                        value={data.user_type_id}
                        className="mt-1 block w-full"
                        autoComplete="user_type_id"
                        handleChange={onHandleChange}
                        required
                        isError={errors?.user_type_id}
                        placeholder="Pilih Status..."
                        options={utype_options}
                    />
                </div>

                <div className="flex items-center justify-between mt-5">
                    <Button processing={processing}>
                        Selesaikan Pendaftaran
                    </Button>
                </div>
            </form>
        </Guest>
    );
}
