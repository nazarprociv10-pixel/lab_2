export default function Header({ theme, toggleTheme }) {
  return (
    <header className="bg-[#090f0c] p-10 border-b border-[#273831] text-center">

      <h1 className="text-4xl font-bold text-white mb-3">
        Проців <span className="text-[#65ffa3]">Назарій</span>
      </h1>

      <p className="text-[#cbd5e1] text-lg">
        Студент спеціальності «Кібербезпека»
      </p>

      <button
        type="button"
        onClick={toggleTheme}
        className="mt-5 px-5 py-2 bg-[#65ffa3]
          text-black font-bold rounded-lg
          cursor-pointer hover:opacity-80"
      >
        {theme === "dark" ? "Денна тема" : "Нічна тема"}
      </button>

    </header>
  );
}