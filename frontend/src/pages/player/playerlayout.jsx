import { Link, Outlet } from "react-router-dom";

function Playerlayout() {
    return (
        <div className="min-h-screen bg-gray-100">
            <div className="bg-orange-950 text-white p-5">
                <h1 className="text-2xl font-bold">Player Panel</h1>
            </div>
            <div className="flex flex-col md:flex-row">
                <nav className="bg-orange-900 text-white p-6 md:w-60">

                    <Link className="block p-3 hover:bg-orange-700 rounded" to="/player/playerdashboard">
                    Dashboard</Link>
                    <Link className="block p-3 hover:bg-orange-700 rounded" to="/player/playerprofile">
                    Profile</Link>
                    <Link className="block p-3 hover:bg-orange-700 rounded" to="/player/matchschedules">
                    Match Schedules</Link>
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

export default Playerlayout;