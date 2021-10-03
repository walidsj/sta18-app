import React from "react";
import Button from "@/Components/Button";
import Guest from "@/Layouts/Guest";
import Input from "@/Components/Input";
import { Head, useForm } from "@inertiajs/inertia-react";
import Label from "@/Components/Label";

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: "",
    });

    const onHandleChange = (event) => {
        setData(event.target.name, event.target.value);
    };

    const submit = (e) => {
        e.preventDefault();

        post(route("password.email"));
    };

    return (
        <Guest>
            <Head title="Lupa Kata Sandi" />

            <div className="mb-4 text-sm text-gray-500 leading-normal">
                Halo, Garuda-Garudi! Kamu lupa kata sandimu? Tidak masalah.
                Hanya perlu beritahu kami alamat email terdaftar kamu dan kami
                akan segera kirim link pembuatan kata sandi baru.
            </div>

            {status && (
                <div className="mb-4 font-medium text-sm bg-green-200 p-2 rounded-xl">
                    {status}
                </div>
            )}

            <form onSubmit={submit}>
                <Label forInput="email">
                    Alamat Email{" "}
                    <span className="text-red-700">Domain @pknstan.ac.id</span>
                </Label>

                <Input
                    type="text"
                    id="email"
                    name="email"
                    value={data.email}
                    className="mt-1 block w-full"
                    isFocused={true}
                    handleChange={onHandleChange}
                    isError={errors?.email}
                    placeholder="Alamat Email"
                />

                <div className="flex items-center justify-end mt-4">
                    <Button className="ml-4" processing={processing}>
                        Kirim Link Reset
                    </Button>
                </div>
            </form>
        </Guest>
    );
}
