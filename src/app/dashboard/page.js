import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import MainContent from "./components/MainContent";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-darkBg text-lightText">
      {/* Sidebar */}
      <Sidebar />

      {/* Main section */}
      <div className="flex-1 p-6">
        <Header />
        <MainContent />
      </div>
    </div>
  );
}

