import React, { useContext } from 'react'
import { UserContext } from './UserProfile'

function UserName() {
    const name=useContext(UserContext)
  return (
    <div>{name}</div>
  )
}

export default UserName