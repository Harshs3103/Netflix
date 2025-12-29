import React, { useState } from 'react'
import Header from './Header'
const Login = () => {

  const[isLogin , setIsLogin] = useState(false);
  const[fullName , setFullName] = useState("");
  const[email , setEmail] = useState("");
  const[password , setPassword] = useState("");

  
  const loginHandler = () => {
    setIsLogin(!isLogin);
  }

const getInputData = (e)=>{
  e.preventDefault();
  console.log(fullName,email,password);
  setFullName("");
  setEmail("");
  setPassword("");
}

  return (
    <div className='relative w-screen h-screen '>
      <Header/>

      {/* bg-image */}
      <div className='absolute'>
        <img className='w-screen h-screen object-cover' src="https://wallpapercave.com/wp/wp14818830.webp" alt="background Image" />
      </div>
      <form action="" onSubmit={getInputData} className='rounded-md absolute bg-black opacity-90 p-12 flex items-center justify-center w-4/12 flex-col my-36 left-0 right-0 mx-auto '>
        <h1 className=' text-white mb-2 font-bold'>{isLogin? "Login":"Signup"}</h1>

        <div className='flex flex-col outline-none p-3 my-2 text-white rounded-sm bg-gray-800'>
          {

          !isLogin && 
          
          <input value={fullName}  onChange={(e) =>setFullName(e.target.value)} className='p-2' type='text' placeholder='Full Name'/>
          }
          <input value={email} onChange={(e) =>setEmail(e.target.value)} className='p-2'type='email' placeholder='Email'/>

          <input value={password} onChange={(e) =>setPassword(e.target.value)} className='p-2'type='password' placeholder='password'/>
          <button className='bg-red-600 mt-4 p-2 rounded-sd text-white font-medium'>{isLogin?"Login":"Signup"}</button>
          <p >{isLogin?'New to Netflix?': "Already have an account?"} <span onClick={loginHandler} className='mt-2 ml-2 text-blue-500 cursor-pointer'>{isLogin?"signup":"Login"}</span></p>
        </div>
      </form>
    </div>
  )
}

export default Login