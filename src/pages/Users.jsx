import { useEffect, useState } from "react"
import api from "../api"

function Users(){

const [users,setUsers] = useState([])
const [roles,setRoles] = useState({})

const loadUsers = async () => {

const res = await api.get("/users")

setUsers(res.data)

const roleMap = {}

res.data.forEach(u=>{
roleMap[u.id] = u.role
})

setRoles(roleMap)

}

const changeRole = async (id) => {

await api.put(`/users/${id}/role`,{
role: roles[id]
})

alert("등급이 변경되었습니다")

loadUsers()

}

const handleSelect = (id,value) => {

setRoles(prev=>({
...prev,
[id]:value
}))

}

useEffect(()=>{

loadUsers()

},[])

return(

<div>

<h2>회원 관리</h2>

<table border="1">

<thead>

<tr>
<th>이름</th>
<th>현재 등급</th>
<th>변경 등급</th>
<th>적용</th>
</tr>

</thead>

<tbody>

{users.map((u)=>{

return(

<tr key={u.id}>

<td>{u.name}</td>

<td>
<b>{u.role}</b>
</td>

<td>

<select
value={roles[u.id]}
onChange={(e)=>handleSelect(u.id,e.target.value)}
>

<option value="master">master</option>
<option value="manager">manager</option>
<option value="staff">staff</option>

</select>

</td>

<td>

<button
onClick={()=>changeRole(u.id)}
>
변경
</button>

</td>

</tr>

)

})}

</tbody>

</table>

</div>

)

}

export default Users