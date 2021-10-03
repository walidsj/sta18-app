import React, { useEffect, useState } from "react";
import Button from "@/Components/Button";
import Guest from "@/Layouts/Guest";
import Input from "@/Components/Input";
import Label from "@/Components/Label";
import { Head, Link, useForm } from "@inertiajs/inertia-react";
import Select from "@/Components/Select";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Register({ user_types }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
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

        post(route("register"));
    };

    const utype_options = user_types.map(({ id, name }) => {
        return { value: id, label: name };
    });

    return (
        <Guest>
            <Head title="Daftar Akun" />

            <div className="mb-3">
                <h1 className="text-2xl font-bold">Daftar Akun</h1>
                <h2>
                    Dapatkan banyak manfaat dengan mendaftar akun STA '18,
                    Garuda-Garudi.
                </h2>
            </div>

            <hr className="border-gray-200 mb-5" />

            <div className="px-6 py-3 bg-yellow-200 text-xs rounded-lg border border-yellow-400">
                <ol className="list-decimal">
                    <li className="list-item">
                        Registrasi akun STA '18 <strong>terintegrasi</strong>{" "}
                        dengan database mahasiswa PKN STAN lulusan tahun 2021
                        berdasarkan alamat{" "}
                        <strong>email domain @pknstan.ac.id</strong>.
                    </li>
                    <li className="list-item">
                        Pendaftaran hanya bisa dilakukan{" "}
                        <strong>satu kali</strong>, jadi pastikan alamat email
                        yang kamu masukkan <strong>benar</strong>.
                    </li>
                    <li className="list-item">
                        Link <strong>verifikasi email</strong> akan dikirim oleh
                        sistem.
                    </li>
                </ol>
            </div>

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
