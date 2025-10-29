import React from 'react'
import './login.css'
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const [UserName, setUserName] = useState("")

    const [password, setpassword] = useState("")
    const navigate = useNavigate()


    const LoginUser = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post('http://localhost:3000/api/login', {
                UserName: UserName,
              
                password: password
            });
            console.log(response)
            alert('login succeccyfully')
            navigate('/')

        } catch(error) {
            if(error.response.data.message ==='username already exists'){
                alert("Username does not eixts");
            }
                else{
                    alert(error.response.data.message||"failed to login");
                }
                console.log(error);
            
        }
    }
  return (
    <div className="login-container">
    
        
      <form className='form-container'>
        <h1>Login</h1>
        <input type="text" placeholder="Username"  onChange={(e) => setUserName(e.target.value)} required/>
        <br />
        
        <input type="password" placeholder="Password"  onChange={(e) => setpassword(e.target.value)} required/>
        <br />
        <button type="submit" onClick={LoginUser}>Sighn in</button>
        </form>

    </div>
  )
}

export default Login