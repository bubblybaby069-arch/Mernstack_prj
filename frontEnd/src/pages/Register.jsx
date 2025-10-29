import React, { useState } from 'react'
import './Register.css'
import { useNavigate } from 'react-router-dom'
import axios from 'axios';


const Register = () => {
    const [UserName, setUserName] = useState("")
    const [Email, setEmail] = useState("")
    const [password, setpassword] = useState("")
    const navigate = useNavigate()


    const RegisterUser = async (e) => {
        e.preventDefault()
        try {
            const response = await axios.post('http://localhost:3000/api/register', {
                UserName: UserName,
                Email: Email,
                password: password
            })
            console.log(response)
            alert('registered succeccyfully')
            navigate('/Login')

        } catch (error) {
            
            if(error.response.data.message==='UserName already exits'){
                alert("Username aldredy eits");
            }
                else{
                    alert(error.response.data.message||"failed to  register");
                }
                console.log(error);
            }
        }
    

    return (

        <div className="register-container">

            <form className="register-form"action="" >
                <h1>Create an Account</h1>
                <input type="text" placeholder="Username" required onChange={(e) => setUserName(e.target.value)} />
                <br />
                <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
                <br />
                <input type="password" placeholder="Password" required onChange={(e) => setpassword(e.target.value)} />
                <br />
                <button type="submit" onClick={RegisterUser}>Sign up</button>
                <p>Alredy you have create account? Login</p>
            </form>
        </div>
    )

}
export default Register