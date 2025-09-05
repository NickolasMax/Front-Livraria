import React, { useState } from "react";
import './Cadastro.css'
import api from '../../services/api.js'


export default function Cadastro() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleLogin (e) {
        e.preventDefault()

        try {
            const payload = {email, password}

            const { data } = await api.post('/login', payload);
            alert(data.response);

            sessionStorage.setItem("token-jwt", data.token);


        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className="login-container">
            <div className="login-box">
                <div className="login-left">
                    <img src="https://cdni.iconscout.com/illustration/premium/thumb/pagina-de-login-illustration-svg-png-download-3783954.png" alt="imagem de login kk" />
                </div>
                <div className="login-right">
                    <h2>LOGIN</h2>
                    <form onSubmit={handleLogin}
                    
                    >
                        
                        <input 
                            type="text" 
                            placeholder ="Insira seu nome Completo: "
                            value={password}
                            onChange={(e) => {setPassword(e.target.value)}}
                            />

                        <input 
                            type="text" 
                            placeholder ="Insira seu Email: "
                            value={email}
                            onChange={(e) => {setEmail(e.target.value)}}
                            />

                        <input 
                            type="password" 
                            placeholder ="Insira sua Senha: "
                            value={password}
                            onChange={(e) => {setPassword(e.target.value)}}
                            />

                        <input 
                            type="password" 
                            placeholder ="Repita sua Senha: "
                            value={password}
                            onChange={(e) => {setPassword(e.target.value)}}
                            />

                        <button>Criar conta</button>
                        
                    </form>
                </div>
            </div>
        </div>
    )
}