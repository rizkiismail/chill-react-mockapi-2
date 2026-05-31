import React, { useState } from "react";
import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import GoogleButton from "../components/auth/GoogleButton";
import { useDispatch } from "react-redux";

import { register } from "../redux/actions/authActions";

export default function RegisterPage({ setView }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const dispatch = useDispatch();
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("EMAIL:", email);
    console.log("PASSWORD:", password);

    if (password !== confirmPassword) {
      alert("Konfirmasi password tidak cocok");
      return;
    }

    dispatch(register(email, password));
  };
  return (
    <AuthLayout background="/register-bg.jpg">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[530px] backdrop-blur-md bg-black/30 rounded-3xl p-10"
      >
        <div className="flex justify-center mb-8">
          <img src="/Logo.png" alt="Logo" className="h-12" />
        </div>

        <h1 className="text-center text-white text-5xl font-bold">Daftar</h1>

        <p className="text-center text-white/80 mt-3 mb-8">Selamat datang!</p>

        <div className="space-y-6">
          <AuthInput
            label="Email"
            placeholder="Masukkan email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <AuthInput
            label="Kata Sandi"
            type="password"
            placeholder="Masukkan kata sandi"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <AuthInput
            label="Konfirmasi Kata Sandi"
            type="password"
            placeholder="Masukkan kata sandi"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full h-12 rounded-full bg-white/20 text-white mt-8"
        >
          Daftar
        </button>

        <div className="text-center text-white/60 my-4">Atau</div>

        <GoogleButton>Daftar dengan Google</GoogleButton>

        <div className="mt-5 text-center text-white/70">
          Sudah punya akun?
          <button onClick={() => setView("login")} className="ml-2">
            Masuk
          </button>
        </div>
      </form>
    </AuthLayout>
  );
}
