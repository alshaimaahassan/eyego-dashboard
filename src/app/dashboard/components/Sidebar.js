export default function Sidebar() {
  return (
    <aside className="w-64 bg-primary p-6 hidden md:block">
      <h2 className="text-2xl font-bold mb-8 text-lightText">Eyego</h2>
      <ul className="space-y-4">
        <li className="hover:text-accent cursor-pointer">🏠 Home</li>
        <li className="hover:text-accent cursor-pointer">📊 Analytics</li>
        <li className="hover:text-accent cursor-pointer">⚙️ Settings</li>
      </ul>
    </aside>
  );
}
