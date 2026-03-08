import { getUser, logout } from "../utils/auth"

function Dashboard(){

const user = getUser()

return(

<div>

<h2>Dashboard</h2>

<p>role : {user.role}</p>

<button onClick={logout}>
로그아웃
</button>

{user.role==="master" && (
<a href="/users">회원관리</a>
)}

</div>

)

}

export default Dashboard