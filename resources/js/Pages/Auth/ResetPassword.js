import React, { useEffect } from "react";
import Button from "@/Components/Button";
import Guest from "@/Layouts/Guest";
import Input from "@/Components/Input";
import Label from "@/Components/Label";
import { Head, useForm } from "@inertiajs/inertia-react";

export default function ResetPassword({ token, email }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token: token,
        email: email,
        password: "",
        password_confirmation: "",
    });

    useEffect(() => {
        return () => {
            reset("password", "password_confirmation");
        };
    }, []);

    const onHandleChange = (event) => {
        setData(event.target.name, event.target.value);
    };

    const submit = (e) => {
        e.preventDefault();

        post(route("password.update"));
    };

    return (
        <Guest>
            <Head title="Reset Kata Sandi" />

            <form onSubmit={submit}>
                <div>
                    <Label forInput="email">
                        Alamat Email{" "}
                        <span className="text-red-700">
                            Domain @pknstan.ac.id
                        </span>
                    </Label>

                    <Input
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="mt-1 block w-full"
                        autoComplete="email"
                        handleChange={onHandleChange}
                        placeholder="Alamat Email"
                        isError={errors?.email}
                        disabled="disabled"
                    />
                </div>

                <div className="mt-4">
                    <Label forInput="password" value="Kata Sandi Baru" />

                    <Input
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="mt-1 block w-full"
                        autoComplete="password"
                        isFocused={true}
                        handleChange={onHandleChange}
                        placeholder="Kata Sandi"
                        isError={errors?.password}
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
                        autoComplete="new-password"
                        handleChange={onHandleChange}
                        isError={errors?.password_confirmation}
                        placeholder="Ulangi Kata Sandi"
                    />
                </div>

                <div className="flex items-center justify-end mt-4">
                    <Button className="ml-4" processing={processing}>
                        Reset Kata Sandi
                    </Button>
                </div>
            </form>
        </Guest>
    );
}
