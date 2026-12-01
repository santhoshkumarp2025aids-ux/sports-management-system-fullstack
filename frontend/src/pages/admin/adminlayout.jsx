import { Link, Outlet } from "react-router-dom";

function Adminlayout() {
    return (
        <div className="min-h-screen bg-gray-100">
            <div className="bg-blue-950 text-white p-5">
                <h1 className="text-2xl font-bold">Admin Panel</h1>
            </div>
            <div className="flex flex-col md:flex-row">
                <nav className="bg-blue-900 text-white p-6 md:w-60 min-h-full">

                    <Link className="block p-3 hover:bg-blue-700 rounded" to="/admin/admindashboard">
                    Dashboard.</Link>
                    <Link className="block p-3 hover:bg-blue-700 rounded" to="/admin/settings">
                    Settings</Link>
                    <Link className="block p-3 hover:bg-blue-700 rounded" to="/admin/users">
                    User Details</Link>
                    <Link className="block p-3 hover:bg-red-600 rounded mt-5" to="/">
                    Logout</Link>
                </nav>
                <main className="flex-1 p-6">
                    <Outlet />
                </main>

            </div>
        </div>
    );
}

export default Adminlayout;