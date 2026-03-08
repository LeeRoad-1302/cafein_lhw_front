import { useEffect } from "react"
import { getToken } from "../utils/auth"

function Login(){

const login = () => {

window.location.href="http://localhost:8000/auth/kakao/login"

}

useEffect(()=>{

const token = getToken()

if(token){

window.location.href="/dashboard"

}

},[])

return(

<div>

<h1>카페 그룹웨어</h1>

<button onClick={login}>
카카오 로그인
</button>

</div>

)

}

export default Login