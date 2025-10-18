import DataTable from "./DataTable";
export default function MainContent() {
    return (
        <>
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* الكروت */}
                <div className="bg-inputBg p-6 rounded-xl shadow-md">
                    <h3 className="text-lg font-semibold mb-2">Total Users</h3>
                    <p className="text-2xl font-bold">128</p>
                </div>
                <div className="bg-inputBg p-6 rounded-xl shadow-md">
                    <h3 className="text-lg font-semibold mb-2">Active Sessions</h3>
                    <p className="text-2xl font-bold">37</p>
                </div>
                <div className="bg-inputBg p-6 rounded-xl shadow-md">
                    <h3 className="text-lg font-semibold mb-2">Reports</h3>
                    <p className="text-2xl font-bold">5</p>
                </div>
            </section>

            <DataTable />
        </>
    );
}
