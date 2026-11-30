import { useForm } from 'react-hook-form'
import { useNavigate, Link } from 'react-router-dom'
import { zodResolver } from '@hookform/resolvers/zod'
import { registerSchema } from '../components/formschema/registerschema'
import API from "../components/api"

function Register() {

    const navigate = useNavigate()

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(registerSchema)
    })

  {/*  function onSubmit(data) {
        console.log(data)
        alert("Registration Successful.")
        navigate("/")
    }
        */}

        async function onSubmit(data) {
    try {
        const response = await API.post("/api/register", data)

        alert(response.data.message)
        navigate("/")
    }
   catch (error) {
    console.log("Registration Error:", error)

    if (error.response) {
        alert(error.response.data.message)
    }
    else {
        alert(error.message)
    }
}
}


    return (
        <div className="min-h-screen flex justify-center items-center bg-gradient-to-r from-blue-950 to-purple-900 p-4">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-2xl">
                <h1 className="text-2xl font-bold text-center text-blue-900 mb-2">
                Sports Management System</h1>

                <h2 className="text-3xl font-bold text-center text-purple-800 mb-6">
                Create Account</h2>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <label className="block font-semibold text-gray-700 mb-2">
                    Name:</label>

                    <input className="w-full border border-gray-300 p-3 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your name" type="text"{...register("name")}/>
                    <p className="text-red-500 text-sm mb-3">
                    {errors.name?.message}
                    </p>

                    <label className="block font-semibold text-gray-700 mb-2">
                    Email:</label>
                    <input className="w-full border border-gray-300 p-3 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your email" type="email" {...register("email")}/>
                    <p className="text-red-500 text-sm mb-3">
                    {errors.email?.message}</p>
                    
                    <label className="block font-semibold text-gray-700 mb-2">
                    Password:</label>

                    <input className="w-full border border-gray-300 p-3 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your password" type="password" {...register("password")}/>
                    <p className="text-red-500 text-sm mb-3">
                        {errors.password?.message}
                    </p>

                    <label className="block font-semibold text-gray-700 mb-2">
                    Age:</label>
                    <input className="w-full border border-gray-300 p-3 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter your age" type="number"{...register("age", { valueAsNumber: true })}/>
                    <p className="text-red-500 text-sm mb-3">
                    {errors.age?.message}</p>

                    <label className="block font-semibold text-gray-700 mb-2">
                    Select Role:</label>

                    <select className="w-full border border-gray-300 p-3 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    {...register("role")}>
                        <option value="">Select Role</option>
                        <option value="Organizer">Organizer</option>
                        <option value="Team Manager">Team Manager</option>
                        <option value="Player">Player</option>
                    </select>
                    <p className="text-red-500 text-sm mb-3">
                    {errors.role?.message}</p>

                    <label className="block font-semibold text-gray-700 mb-2">
                    Select Sport:</label>

                    <select className="w-full border border-gray-300 p-3 rounded-lg mb-5 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    {...register("sport")}>
                        <option value="">Select Sport</option>
                        <option value="Cricket">Cricket</option>
                        <option value="Football">Football</option>
                        <option value="Basketball">Basketball</option>
                        <option value="Volleyball">Volleyball</option>
                        <option value="Badminton">Badminton</option>
                        <option value="Tennis">Tennis</option>
                    </select>
                    <p className="text-red-500 text-sm mb-4">
                        {errors.sport?.message}
                    </p>

                    <button className="w-full bg-blue-800 text-white p-3 rounded-lg font-semibold hover:bg-purple-700
                    "type="submit">Register</button>

                </form>

                <p className="text-center text-gray-600 mt-6">
                    Already have an account?

                    <Link to="/" className="text-blue-700 font-bold ml-1 hover:text-purple-700">
                    Login Here
                    </Link>
                </p>

            </div>
        </div>
    )
}

export default Register
