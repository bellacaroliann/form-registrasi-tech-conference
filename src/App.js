import "./styles.css";
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";

export default function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const [isSubmitted, setIsSubmitted] = useState(false);

  const validatePassword = (value) => {
    const hasNumber = /\d/;
    const hasSymbol = /[!@#$%^&*]/;
    return (
      (value.length >= 8 && hasNumber.test(value) && hasSymbol.test(value)) ||
      "Password harus 8+ karakter, mengandung angka & simbol"
    );
  };

  const onSubmit = (data) => {
    console.log(data);
    setIsSubmitted(true);
    reset();
  };

  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => setIsSubmitted(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isSubmitted]);

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 border rounded-2xl shadow">
      <h2 className="text-2xl font-semibold mb-6 text-center">
        Formulir Pendaftaran Event
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* 1️⃣ Nama Lengkap */}
        <label>Nama Lengkap</label>
        <input
          {...register("fullName", { required: "Nama lengkap wajib diisi" })}
          className="w-full p-2 border rounded mb-2"
        />
        {errors.fullName && <p>{errors.fullName.message}</p>}

        {/* 2️⃣ Username */}
        <label>Username</label>
        <input
          {...register("username", {
            required: "Username wajib diisi",
            minLength: { value: 6, message: "Username minimal 6 karakter" },
            maxLength: { value: 20, message: "Username maksimal 20 karakter" },
          })}
          className="w-full p-2 border rounded mb-2"
        />
        {errors.username && <p>{errors.username.message}</p>}

        {/* 3️⃣ Email */}
        <label>Email</label>
        <input
          {...register("email", {
            required: "Email wajib diisi",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Format email tidak valid",
            },
          })}
          className="w-full p-2 border rounded mb-2"
        />
        {errors.email && <p>{errors.email.message}</p>}

        {/* 4️⃣ Password */}
        <label>Password</label>
        <input
          type="password"
          {...register("password", {
            required: "Password wajib diisi",
            validate: validatePassword,
          })}
          className="w-full p-2 border rounded mb-2"
        />
        {errors.password && <p>{errors.password.message}</p>}

        {/* 5️⃣ Umur */}
        <label>Umur</label>
        <input
          type="number"
          {...register("age", {
            required: true,
            min: 18,
            max: 100,
          })}
          className="w-full p-2 border rounded mb-2"
        />
        {errors.age && <p>Peserta harus berusia antara 18 dan 100 tahun</p>}

        {/* 6️⃣ Tipe Tiket */}
        <label>Tipe Tiket</label>
        <select
          {...register("ticketType", {
            required: "Anda harus memilih tipe tiket",
          })}
          className="w-full p-2 border rounded mb-2"
        >
          <option value="">-- Pilih Tipe Tiket --</option>
          <option value="General Access">General Access</option>
          <option value="VIP">VIP</option>
          <option value="Student">Student</option>
        </select>
        {errors.ticketType && <p>{errors.ticketType.message}</p>}

        {/* 7️⃣ Website */}
        <label>Situs Web Pribadi</label>
        <input
          {...register("websiteUrl", {
            pattern: {
              value: /^(https?:\/\/)?([\w-]+(\.[\w-]+)+)([/?#][^\s]*)?$/,
              message: "Format URL tidak valid",
            },
          })}
          className="w-full p-2 border rounded mb-2"
        />
        {errors.websiteUrl && <p>{errors.websiteUrl.message}</p>}

        {/* 8️⃣ Persetujuan */}
        <label>
          <input
            type="checkbox"
            {...register("agreeToTerms", {
              required: "Anda harus menyetujui syarat dan ketentuan",
            })}
          />{" "}
          Saya setuju dengan Syarat & Ketentuan
        </label>
        {errors.agreeToTerms && <p>{errors.agreeToTerms.message}</p>}

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded mt-4"
        >
          Daftar Sekarang
        </button>
      </form>

      {isSubmitted && (
        <p className="text-green-600 text-center mt-4">Registrasi Berhasil!</p>
      )}
    </div>
  );
}
