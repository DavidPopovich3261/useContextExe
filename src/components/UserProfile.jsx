import React, { createContext } from 'react'
import UserName from './UserName'

const UserContext=createContext()
function UserProfile(props) {
  return (
    <UserContext value={props.name}>
        <UserName/>
    </UserContext>
  )
}

export { UserProfile ,UserContext}