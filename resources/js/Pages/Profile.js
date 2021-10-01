import React from "react";
import Authenticated from "@/Layouts/Authenticated";
import { Head, Link } from "@inertiajs/inertia-react";
import { FaArrowCircleRight } from "react-icons/fa";
import BackButton from "@/Components/BackButton";

export default function Profile({ user }) {
    return (
        <Authenticated>
            <Head title="Akunku" />

            <BackButton title="Akunku" />

            <div
                className="text-white bg-red-900 flex flex-col gap-3 justify-center items-center shadow-md rounded-xl p-6"
                style={{
                    background:
                        "linear-gradient(0deg, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.5)), url(images/bg-profile.jpg)",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                }}
            >
                <img
                    src={`https://ui-avatars.com/api/?name=${user.name}&color=7F9CF5&background=EBF4FF`}
                    alt={user.name}
                    className="object-cover w-16 h-16 rounded-full"
                />
                <div className="text-center">
                    <h3 className="text-xl font-bold">{user.name}</h3>
                    <h4 className="text-sm">{user.major.name}</h4>
                </div>
            </div>

            <div className="bg-white shadow-md rounded-xl p-3">
                <h5 className="font-bold text-sm">NPM</h5>
                {user.npm}
            </div>

            <div className="bg-white shadow-md rounded-xl p-3">
                <h5 className="font-bold text-sm">Alamat Email</h5>
                {user.email}
            </div>

            <div className="bg-white shadow-md rounded-xl p-3">
                <h5 className="font-bold text-sm">Status</h5>
                {user.user_type.name}
            </div>

            <div className="bg-white shadow-md rounded-xl p-3">
                <h5 className="font-bold text-sm">Jenis Akun</h5>
                {user.role}
            </div>

            <div>
                <span className="text-sm text-gray-700">
                    Hubungi admin kalau kamu ingin ganti data profilmu.
                </span>
            </div>
        </Authenticated>
    );
}
