import React from 'react'
import "./UserCard.css";

function userCard({user}) {
  return (
    <div className="user-card">
        <img 
        src={user.avatar_url} 
        alt={user.login}
        width="120"
         />

         <h2>{user.name}</h2>
         <p>{userCard.bio}</p>

         <div className="stats">
            <p>followers : {user.followers}</p>
            <p>Following : {user.following}</p>
            <p>Repositories : {user.public_repos}</p>
         </div>
    </div>
  )
}

export default userCard