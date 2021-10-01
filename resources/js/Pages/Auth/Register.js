import React, { useEffect } from "react";
import Button from "@/Components/Button";
import Guest from "@/Layouts/Guest";
import Input from "@/Components/Input";
import Label from "@/Components/Label";
import { Head, Link, useForm } from "@inertiajs/inertia-react";
import Select from "@/Components/Select";

export default function Register({ majors, user_types }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        npm: "",
        email: "",
        password: "",
        password_confirmation: "",
        major_id: "",
        user_type_id: "",
    });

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

        post(route("register"));
    };

    const major_options = majors.map(({ id, name }) => {
        return { value: id, label: name };
    });

    const utype_options = user_types.map(({ id, name }) => {
        return { value: id, label: name };
    });

    return (
        <Guest>
            <Head title="Daftar Akun" />

            <div className="mb-3">
                <h1 className="text-2xl font-bold">Daftar Akun</h1>
                <h2>
                    Dapatkan banyak manfaat dengan mendaftar akun STA18, Garuda.
                </h2>
            </div>

            <hr className="border-gray-200 mb-5" />

            <form onSubmit={submit}>
                <div>
                    <Label forInput="name" value="Nama Lengkap" />

                    <Input
                        id="name"
                        type="text"
                        name="name"
                        value={data.name}
                        className="mt-1 block w-full"
                        autoComplete="name"
                        isFocused={true}
                        isError={errors?.name}
                        handleChange={onHandleChange}
                        required
                        placeholder="Nama Lengkap"
                    />
                </div>

                <div className="mt-4">
                    <Label forInput="npm" value="NPM" />

                    <Input
                        id="npm"
                        type="text"
                        name="npm"
                        value={data.npm}
                        className="mt-1 block w-full"
                        autoComplete="npm"
                        isFocused={true}
                        isError={errors?.npm}
                        handleChange={onHandleChange}
                        required
                        placeholder="NPM"
                    />
                </div>

                <div className="mt-4">
                    <Label forInput="email" value="Alamat Email" />

                    <Input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="mt-1 block w-full"
                        autoComplete="email"
                        isError={errors?.email}
                        handleChange={onHandleChange}
                        required
                        placeholder="Alamat Email"
                    />
                </div>

                <div className="mt-4">
                    <Label forInput="password" value="Kata Sandi" />

                    <Input
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="mt-1 block w-full"
                        autoComplete="password"
                        isError={errors?.password}
                        handleChange={onHandleChange}
                        required
                        placeholder="Kata Sandi"
                    />
                </div>

                <div className="mt-4">
                    <Label
                        forInput="password_confirmation"
                        value="Ulangi Kata Sandi"
                    />

                    <Input
                        id="password_confirmation"
                        type="password"
                        name="password_confirmation"
                        value={data.password_confirmation}
                        className="mt-1 block w-full"
                        isError={errors?.password_confirmation}
                        handleChange={onHandleChange}
                        required
                        placeholder="Ulangi Kata Sandi"
                    />
                </div>

                <div className="mt-4">
                    <Label forInput="major_id" value="Program Studi" />

                    <Select
                        id="major_id"
                        name="major_id"
                        value={data.major_id}
                        className="mt-1 block w-full"
                        autoComplete="major_id"
                        handleChange={onHandleChange}
                        required
                        isError={errors?.major_id}
                        placeholder="Pilih Program Studi..."
                        options={major_options}
                    />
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
                    <Link
                        href={route("login")}
                        className=" text-sm text-red-800 hover:text-red-900"
                    >
                        Aku ingin login.
                    </Link>
                    <Button processing={processing}>Daftar</Button>
                </div>
            </form>
        </Guest>
    );
}
