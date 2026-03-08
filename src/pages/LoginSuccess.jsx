import { useEffect } from "react"
import { useSearchParams } from "react-router-dom"

function LoginSuccess(){

const [params] = useSearchParams()

useEffect(()=>{

const token = params.get("token")

localStorage.setItem("token",token)

window.location.href="/dashboard"

},[])

return <div>로그인중...</div>

}

export default LoginSuccess