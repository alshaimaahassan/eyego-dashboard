export default function Header() {
  return (
    <header className="flex justify-between items-center mb-8">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="flex items-center gap-3">
        <span className="text-lightText">Hi, Shaimaa 👋</span>
        <button className="bg-accent text-darkBg px-4 py-2 rounded-lg font-medium hover:opacity-90">
          Logout
        </button>
      </div>
    </header>
  );
}
