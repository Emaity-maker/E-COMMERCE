import React from 'react'
import './CSS/loginsignup.css'
const LoginSignup = () => {
    return (
        <div className='login-signup'>
            <div className="loginsi">
                <h1>Sign Up</h1>
                <div className="loginsignup-fields">
                    <input type="text" placeholder = 'Your Name'/>
                    <input type="email" placeholder = 'Email Address'/>
                    <input type="password" placeholder = 'Password'/>
                </div>
                <button>Continue</button>
                <p className="loginsignup-login">Already have an account?</p>
                <div className="loginsignup-agree">
                    <input type="checkbox" />
                    <p>I agree to the Terms of Service and Privacy Policy</p>
                </div>
            </div>

        </div>
    )
}
export default LoginSignup