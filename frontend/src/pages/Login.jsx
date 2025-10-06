import React, { useState } from 'react'
import { loginApi } from '../Api'
import { registerApi } from '../Api'


const Login = () => {
  const [state, setState] = useState('Sign Up')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const onSubmitHandler = async (event) => {
  event.preventDefault();
  try {
    if (state === 'Sign Up') {
      const res = await registerApi(name, email, password);
      console.log("REGISTER SUCCESS:", res);
      alert("Account created successfully!");
      setState('Login'); // Μετά τη δημιουργία χρήστη, γυρνάει στο login
      return;
    }

    // 🔹 Login logic
    const data = await loginApi(email, password);
    console.log("🔹 FULL loginApi response:", data);

    if (!data || !data.token) {
      alert("No response from server");
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("userId", data.user.id);
    localStorage.setItem("user", JSON.stringify(data.user));

    alert("Login successful");
    window.location.href = "/my-profile";
  } catch (err) {
    console.error("Login/Register error:", err);
    alert("Something went wrong");
  }
};


  return (
    <form className='min-h-[80vh] flex items-center'>
      <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg'>
        <p className='text-2xl font-semibold'>
          {state === 'Sign Up' ? 'Create an account' : 'Login'}
        </p>
        <p>Please {state === 'Sign Up' ? 'Create an account' : 'Login'} to book appointment</p>

        {state === 'Sign Up' && (
          <div className='w-full'>
            <p className='text-left'>Full Name</p>
            <input
              className='border border-[#DADADA] rounded w-full p-2 mt-1'
              type='text'
              placeholder='Full Name'
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        )}

        <div className='w-full'>
          <p className='text-left'>Email</p>
          <input
            className='border border-[#DADADA] rounded w-full p-2 mt-1'
            type='email'
            placeholder='Email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className='w-full'>
          <p className='text-left'>Password</p>
          <input
            className='border border-[#DADADA] rounded w-full p-2 mt-1'
            type='password'
            placeholder='Password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          className='bg-[#2563EB] text-white rounded w-full p-2 mt-1'
          onClick={onSubmitHandler}
        >
          {state}
        </button>

        {state === 'Sign Up' ? (
          <p>
            Already have an account?{' '}
            <span
              className='text-blue-600 cursor-pointer'
              onClick={() => setState('Login')}
            >
              Login
            </span>
          </p>
        ) : (
          <p>
            Create a new account?{' '}
            <span
              className='text-blue-600 cursor-pointer'
              onClick={() => setState('Sign Up')}
            >
              Sign Up
            </span>
          </p>
        )}
      </div>
    </form>
  )
}

export default Login
