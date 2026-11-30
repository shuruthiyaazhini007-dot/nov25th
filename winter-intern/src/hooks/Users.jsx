import { useState, useEffect } from 'react'

const Users = () => {
    const [users, setUsers] = useState([])

    useEffect(() => {
        const getUsers = async () => {

            const response = await fetch(
                'https://jsonplaceholder.typicode.com/users',
            )

            const data = await response.json()
            setUsers(data)
            console.log(data)
        }

        getUsers()
    }, [])

    return (
        <div>
            <h1>Users Name</h1><hr />
            <ul>
                {users.map(user => (
                    <li key={user.id}>
                        Name-{user.name} <br /> 
                        Email-{user.email} <hr />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Users