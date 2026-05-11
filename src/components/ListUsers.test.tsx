import { http, HttpResponse } from 'msw'
import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { ListUsers } from './ListUsers'
import { server } from '../mock/server'
import { renderWithQueryClient } from '../test/utils/RenderWithQueryClient'

test('ListUsers', async () => {
    renderWithQueryClient(<ListUsers />)

    const user = await screen.findByText('Hello@gmail.com')
    expect(user).toBeInTheDocument()
})

test('Failed fetch', async () => {
    server.use(
        http.get('http://example.com/api/users', () => {
            return new HttpResponse(null, { status: 500 })
        })
    )
    
    renderWithQueryClient(<ListUsers />)

    
    const error = await screen.findByText('Failed to fetch users')
    expect(error).toBeInTheDocument()
})
