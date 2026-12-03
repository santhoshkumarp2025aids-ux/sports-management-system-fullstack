import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../components/api"

function Login() {
    const navigate = useNavigate();
    const [formdata, setformdata] = useState({
        role: "",
        email: "",
        password: ""
    });

    function handlechange(e) {
        setformdata({...formdata,
            [e.target.name]: e.target.value});
    }

    async function handlelogin(e) {
    e.preventDefault()

    if (formdata.role === "") {
        alert("Please select your role")
        return
    }

    try {
        const response = await API.post("/api/login", formdata)

        alert(response.data.message)

        localStorage.setItem("token", response.data.token);


        if (response.data.role === "organizer") {
            navigate("/organizer/organizerdashboard")
        }
        else if (response.data.role === "teammanager") {
            navigate("/teammanager/teammanagerdashboard")
        }
        else if (response.data.role === "player") {
            navigate("/player/playerdashboard")
        }

    }
    catch (error) {
        console.log("Login Error:", error)

        if (error.response) {
            alert(error.response.data.message)
        }
        else {
            alert("Server connection failed")
        }
    }
}

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-950 to-purple-900 p-4">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl">
            <h1 className="text-3xl font-bold text-center text-blue-900 mb-2">Sports Management System</h1>
            <h2 className="text-center text-gray-500 mb-6" >Login</h2>
            <form onSubmit={handlelogin}>
                <label className="block font-semibold mb-2">Select Role:</label>
                <br />
                <select  className="w-full border p-3 rounded-lg mb-4" name="role" value={formdata.role} onChange={handlechange}>
                    <option value="">Select Role</option>
                    <option value="admin">Admin</option>
                    <option value="organizer">Organizer</option>
                    <option value="teammanager">Team Manager</option>
                    <option value="player">Player</option>
                </select>
                <br /><br />

                <label className="block font-semibold mb-2">Email:</label>
                <br />
                <input  className="w-full border p-3 rounded-lg mb-4" 
                type="email" name="email" placeholder="Enter Email" value={formdata.email}
                    onChange={handlechange} required/>
                <br /><br />

                <label className="block font-semibold mb-2">Password:</label>
                <br />
                <input   className="w-full border p-3 rounded-lg mb-6"
                type="password" name="password" placeholder="Enter Password" value={formdata.password} 
                onChange={handlechange} required/>
                <br /><br />

                <button  className="w-full bg-blue-800 text-white p-3 rounded-lg hover:bg-purple-700" type="submit">Login</button>

            </form>
            <p>
                Don't have an account?
                <Link className="text-blue-700 font-bold ml-1"to="/register"> Register Here</Link>
            </p>
        </div>
        </div>
    );
}

export default Login;
