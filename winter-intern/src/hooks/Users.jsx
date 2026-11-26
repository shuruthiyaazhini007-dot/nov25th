import { usestate, useEffect } from "react"
const Users = () => {
    const [users, setUsers] = useState([])

    useEffect(() => {
        const getUsers = async () => {
            

            const response = await fetch(
                'https://jsonplaceholder.typicode.com/users',
            )

            const data = await response.json()
        }

        getUsers()
    }, [])

    return (
        <div>Users</div>
    )
}
