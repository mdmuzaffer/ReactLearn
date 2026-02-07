import { useState, createContext } from 'react'
import Parent from './component/Parent'

export const UserContext = createContext()

function App() {

  const [user, setUser] = useState({
    name: 'Muzaffer',
    role: 'Admin'
  })

  return (
    <UserContext.Provider value={user}>
      <Parent />
    </UserContext.Provider>
  )
}

export default App
