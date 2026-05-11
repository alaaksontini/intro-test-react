import { http, HttpResponse } from 'msw'
import { users } from './data'

const baseUrl = 'http://example.com'

export const handlers = [
    http.get(`${baseUrl}/api/users`, () => {
        return HttpResponse.json(users)
    })    
]