import { useEffect, useState } from 'react'
import API from '../../components/api'

function UserDetails() {

    const [users, setUsers] = useState([])

    useEffect(() => {
        getUsers()
    }, [])

    async function getUsers() {
        try {
            const response = await API.get("/api/users")
            setUsers(response.data.users)
        }
        catch (error) {
            console.log(error)
            alert("Failed to fetch users")
        }
    }

    return (
        <div className="p-6">

            <h1 className="text-2xl font-bold mb-5">
                Registered Users
            </h1>

            <table className="w-full border border-gray-300">

                <thead>
                    <tr className="bg-blue-900 text-white">
                        <th className="p-3">S.No</th>
                        <th className="p-3">Name</th>
                        <th className="p-3">Email</th>
                        <th className="p-3">Age</th>
                        <th className="p-3">Role</th>
                        <th className="p-3">Sport</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((user, index) => (
                        <tr key={user._id} className="text-center border">
                            <td className="p-3">{index + 1}</td>
                            <td className="p-3">{user.name}</td>
                            <td className="p-3">{user.email}</td>
                            <td className="p-3">{user.age}</td>
                            <td className="p-3">{user.role}</td>
                            <td className="p-3">{user.sport}</td>
                        </tr>
                    ))}
                </tbody>

            </table>

            {users.length === 0 && (
                <p className="text-center mt-5">
                    No registered users found.
                </p>
            )}

        </div>
    )
}

export default UserDetails