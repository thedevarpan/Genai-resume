import React, { useState } from 'react'
import "../auth.form.scss"
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
const Login = () => {
  const { loading, handleLogin } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    handleLogin({ email, password })
    navigate("/")
  }

  if (loading) {
    return (<main>Loading...</main>)
  }



  return (
    <main>
      <div className="form-container">
        <h1>Login</h1>

        <form onSubmit={handleSubmit} action="">
          {/* Email field  */}
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              onChange={(e) => { setEmail(e.target.value) }}
              value={email}
              type="email" id="email" name="email" placeholder="Enter your email" />
          </div>

          {/* Password Field */}
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              onChange={(e) => { setPassword(e.target.value) }}
              value={password}
              type="passsword" id="password" name="password" placeholder="Enter your password" />
          </div>

          <button className="button primary-button">Login</button>

        </form>
        <p>Don't have any account? <Link to={"/register"}>Register</Link> </p>
      </div>
    </main>
  )
}

export default Login