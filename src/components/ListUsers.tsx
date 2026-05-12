import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Link } from "react-router-dom";
type User = {
    id: string
    email: string
    username: string
}
export function ListUsers() {
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");

  const { data: users, error } = useQuery<User[]>({
    queryKey: ["users"],
    queryFn: async () => {
      const result = await fetch("http://example.com/api/users");
      if (!result.ok) {
        throw new Error("Failed to fetch users");
      }
      return result.json();
    },
  });

  const createMutation = useMutation({
    mutationFn: async (body: {email: string, username:string}) => {
         const res = await fetch('http://example.com/api/users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            })
            if (!res.ok) throw new Error('Failed to create user')
            return res.json()
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] })
            setEmail('')
            setUsername('')
        }
    })

    const deleteMutation = useMutation({
        mutationFn: async (id: string) => {
            await fetch(`http://example.com/api/users/${id}`, { method: 'DELETE' })
        },
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['users'] })
    })
  

  return (
    <div>
        <h1>Liste des utilisateurs</h1>    
        <Link to="/users/new">Nouvel utilisateur</Link>
      <div>{error?.message}</div>

       <input
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
            />
            <input
                placeholder="Username"
                value={username}
                onChange={e => setUsername(e.target.value)}
            />
            <button onClick={() => createMutation.mutate({ email, username })}>
                Add user
            </button>

     <table>
                <thead>
                    <tr>           
                        <th>Email</th>
                        <th>Username</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users?.map((user) => (
                        <tr key={user.id}>
                            <td>{user.email}</td>
                            <td>{user.username}</td>
                            <td>
                                <button onClick={() => deleteMutation.mutate(user.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
    </div>
  );
}
