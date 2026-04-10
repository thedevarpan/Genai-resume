import React from 'react'
import "../auth.form.scss"
import { Link } from 'react-router'
const Login = () => {
  const handleSubmit = (e) => {
    e.preventDefault()
  }
  return (
    <main>
      <div className="form-container">
        <h1>Login</h1>

        <form onSubmit={handleSubmit} action="">
          {/* Email field  */}
          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="Enter your email" />
          </div>

          {/* Password Field */}
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input type="passsword" id="password" name="password" placeholder="Enter your password" />
          </div>

          <button className="button primary-button">Login</button>

        </form>
        <p>Don't have any account? <Link to={"/register"}>Register</Link> </p>
      </div>
    </main>
  )
}

export default Login