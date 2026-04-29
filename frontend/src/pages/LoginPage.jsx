import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(form.username, form.password);
      navigate("/");
    } catch (error) {
      alert("Ошибка входа");
    }
  };

  return (
    <div className="mx-auto max-w-md rounded-2xl border border-cyan-500/20 bg-[#0b1220]/80 p-6 shadow-2xl">
      <h1 className="mb-4 text-2xl font-bold text-cyan-300">Вход</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white"
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <input
          type="password"
          className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-white"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button className="w-full rounded-xl bg-cyan-500 px-4 py-3 font-semibold text-slate-950 hover:bg-cyan-400">
          Войти
        </button>
      </form>
    </div>
  );
}