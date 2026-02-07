import { useContext } from 'react'
import { UserContext } from '../App'
function Child() {
     const user = useContext(UserContext)
  return (
    <div>
      <h6>THis is child compnent {user.name}</h6>
      <h6>THis is child compnent {user.role}</h6>
    </div>
  )
}

export default Child
