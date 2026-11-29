import { Link, Outlet } from "react-router-dom";

function Organizerlayout() {
    return (
        <div className="min-h-screen bg-gray-100">
            <div className="bg-purple-950 text-white p-5">
                <h1 className="text-2xl font-bold">Organizer Panel</h1>
            </div>
            <div className="flex flex-col md:flex-row">
                <nav className="bg-purple-900 text-white p-6 md:w-60">

                    <Link className="block p-3 hover:bg-purple-700 rounded" to="/organizer/organizerdashboard">
                    Dashboard</Link>
                    <Link className="block p-3 hover:bg-purple-700 rounded" to="/organizer/tournaments">
                    Tournaments</Link>
                    <Link className="block p-3 hover:bg-purple-700 rounded" to="/organizer/matches">
                    Matches</Link>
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

export default Organizerlayout;