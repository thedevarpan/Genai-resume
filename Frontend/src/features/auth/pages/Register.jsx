import React, { use } from 'react'
import { useNavigate, Link } from 'react-router'

const Register = () => {
    const navigate = useNavigate()


    const handleSubmit = (e) => {
        e.preventDefault()
    }

  return (
      <main>
          <div className="form-container">
              <h1>Register</h1>

              <form onSubmit={handleSubmit} action="">
                  {/* Email field  */}
                  <div className="input-group">
                      <label htmlFor="email">Username</label>
                      <input type="username" id="username" name="nsername" placeholder="Enter your username" />
                  </div>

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

                  <button className="button primary-button">Register</button>

              </form>

              <p>Already have an account? <Link to={"/login"}>Login</Link></p>
          </div>
      </main>
  )
}

export default Register
