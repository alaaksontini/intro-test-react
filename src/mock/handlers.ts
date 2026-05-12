import { http, HttpResponse } from 'msw'
import { users } from './data'

const baseUrl = 'http://example.com'

export const handlers = [
    http.get(`${baseUrl}/api/users`, () => {
        return HttpResponse.json(users)
    }) ,   

    http.post(`${baseUrl}/api/users`, async ({request}) => {
    const body = await request.json() as {
    email: string
    username: string
}
    const newUser = { id: String(Date.now()), ...body }
    users.push(newUser)
    return HttpResponse.json(newUser, {status:201}) 
    }),

    http.delete(`${baseUrl}/api/users/:id`, ({ params }) => {
        const index = users.findIndex(u => u.id === params.id)

        if (index !== -1) {
        users.splice(index, 1)
    }

    return new HttpResponse(null, { status: 204 })
})


    
    
]