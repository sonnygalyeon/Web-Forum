import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="border-b border-cyan-500/20 bg-[#081120]/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link to="/" className="text-2xl font-bold text-cyan-300">
          Cosmic Forum
        </Link>

        <nav className="flex gap-4 text-sm">
          <Link to="/" className="text-white hover:text-cyan-300">Главная</Link>
          <Link to="/topics/create" className="text-white hover:text-cyan-300">Создать тему</Link>
          <Link to="/login" className="text-white hover:text-cyan-300">Вход</Link>
          <Link to="/register" className="text-white hover:text-cyan-300">Регистрация</Link>
        </nav>
      </div>
    </header>
  );
}