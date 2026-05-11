import { useQuery } from "@tanstack/react-query"

export function ListUsers() {

    const { data: users, error } = useQuery({
        queryKey: ['users'],
        queryFn: async () => {
            const result = await fetch('http://example.com/api/users')
            if (!result.ok) {
                throw new Error('Failed to fetch users')
            }
            return result.json()
        }
    })

    return (
        <div>
            <div>{error?.message}</div>
            <table>
                <thead>
                    <th>
                        <td>Email</td>
                        <td>Username</td>
                    </th>
                </thead>
                <tbody>
                    {users?.map((user) => (
                        <tr key={user.id}>
                            <td>{user.email}</td>
                            <td>{user.username}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}