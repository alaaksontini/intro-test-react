import { Routes, Route } from 'react-router-dom'
import { ListUsers } from './components/ListUsers'
import { CreateUser } from './components/CreateUser'

function App() {
  return (
    <Routes>
      <Route path="/users" element={<ListUsers />} />
      <Route path="/users/new" element={<CreateUser />} />
    </Routes>
  )
}

export default App