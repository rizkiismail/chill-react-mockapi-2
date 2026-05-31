import React, { useState } from "react";

import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import GoogleButton from "../components/auth/GoogleButton";

import { useDispatch } from "react-redux";
import { login } from "../redux/actions/authActions";

export default function LoginPage({ setView }) {
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    dispatch(login(email, password));
  };

  return (
    <AuthLayout background="/login-bg.jpg">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[530px] backdrop-blur-md bg-black/30 rounded-3xl p-10"
      >
        <div className="flex justify-center mb-8">
          <img src="/Logo.png" alt="Logo" className="h-12" />
        </div>

        <h1 className="text-center text-white text-5xl font-bold">Masuk</h1>

        <p className="text-center text-white/80 mt-3 mb-8">
          Selamat datang kembali!
        </p>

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
        </div>

        <div className="flex justify-between mt-5 text-white/70">
          <button type="button" onClick={() => setView && setView("register")}>
            Belum punya akun? Daftar
          </button>

          <button type="button">Lupa kata sandi?</button>
        </div>

        <button
          type="submit"
          className="w-full h-12 rounded-full bg-white/20 text-white mt-8"
        >
          Masuk
        </button>

        <div className="text-center text-white/60 my-4">Atau</div>

        <GoogleButton>Masuk dengan Google</GoogleButton>
      </form>
    </AuthLayout>
  );
}
