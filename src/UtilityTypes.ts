type User = {
  id:number
  username:string
  role:'member' | 'contributor' | 'admin'
}

const users: User[] = [
  {id:1, username: 'john_doe',role:'member'},
  {id:2, username: 'jane_smith',role:'contributor'},
  {id:3, username: 'alice_jones',role:'admin'},
  {id:4, username: 'charlie_brown',role:'member'},
]


function updateUser(id:number,updates:any){
  console.log(users)
  const foundUser = users.find(user=>user.id == id)
  if(!foundUser){
    console.error('User not found')
    return
  }
  console.log(id)
  console.log(updates)
  console.log(foundUser)
  Object.assign(foundUser,updates)
  console.log(users)
}

// Example updates:
updateUser(1,{username:'new_john_doe'})
updateUser(4,{role:'contributor'})

