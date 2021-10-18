import React, { useEffect, useState } from "react";
import Button from "@/Components/Button";
import Checkbox from "@/Components/Checkbox";
import Guest from "@/Layouts/Guest";
import Input from "@/Components/Input";
import Label from "@/Components/Label";
import { Head, Link, useForm } from "@inertiajs/inertia-react";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: "",
    });

    const [passwordShow, setPasswordShow] = useState(false);

    useEffect(() => {
        return () => {
            reset("password");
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

        post(route("login"));
    };

    return (
        <Guest>
            <Head title="Login" />

            <div className="mb-3">
                <h1 className="text-2xl font-bold">Login Akun</h1>
                <h2>Yuk login untuk mengakses fitur kami, Garuda-Garudi.</h2>
            </div>

            <hr className="border-gray-200 mb-5" />

            <div className="p-3 bg-blue-200 text-xs rounded-lg border border-blue-400">
                Registrasi akun STA '18 <strong>bersifat wajib</strong> karena
                tidak hanya digunakan untuk pemeringkatan dan simulasi, namun
                juga dalam rangka <strong>pemberkasan</strong> lulusan.
            </div>

            {status && (
                <div className="mb-4 font-medium text-sm text-green-600">
                    {status}
                </div>
            )}

            <form onSubmit={submit}>
                <div className="mt-4">
                    <Label forInput="email">
                        Alamat Email{" "}
                        <span className="text-red-700">
                            Domain @pknstan.ac.id
                        </span>
                    </Label>

                    <Input
                        id="email"
                        type="text"
                        name="email"
                        value={data.email}
                        className="mt-1 block w-full"
                        autoComplete="email"
                        isFocused={true}
                        isError={errors?.email}
                        handleChange={onHandleChange}
                        placeholder="Alamat Email"
                        required
                    />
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
                        placeholder="Kata Sandi"
                        required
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

                <div className="flex items-center justify-between mt-4">
                    <label className="flex items-center">
                        <Checkbox
                            name="remember"
                            value={data.remember}
                            handleChange={onHandleChange}
                        />

                        <span className="ml-2 text-sm text-gray-600">
                            Ingat aku
                        </span>
                    </label>
                    {canResetPassword && (
                        <Link
                            href={route("password.request")}
                            className=" text-sm text-red-800 hover:text-red-900"
                        >
                            Lupa kata sandi?
                        </Link>
                    )}
                </div>

                <div className="flex items-center justify-between mt-4">
                    <Link
                        href={route("register")}
                        className=" text-sm text-red-800 hover:text-red-900"
                    >
                        Aku belum daftar.
                    </Link>
                    <Button className="ml-4" processing={processing}>
                        Login
                    </Button>
                </div>
            </form>
        </Guest>
    );
}
