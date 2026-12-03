import React, { useEffect, useState } from 'react'
import { FaCheckCircle, FaEyeSlash, FaEye, FaArrowRight} from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';



const AwesomeToast = ({message, icon}) =>(
 <div className='animate-slide-in fixed bottom-6 right-6 flex items-center bg-gradient-to-r from-amber-500 to-amber-600
 px-6 py-4 rounded-lg shadow-lg border-2 border-amber-300/20'>
  <span className='text-2xl mr-3 text-[#2D1BOE]'>{icon}</span>
  <span className='font-semibold text-[#2D1BOE]'>{message}</span>

 </div>
)



const SignUp = () => {

  const[showToast, setShowToast] = useState(false);
  const[showPassword, setShowPassword] = useState(false)
  const[error, setError] = useState('');
  const[isSubmitting, setIsSubmitting] = useState(false);
  const[formData, setFormData] = useState(
    {
      username:'',
      email:'',
      password:''

    });
  const navigate = useNavigate();

//for toast

useEffect(() =>{
  if(showToast)
  {
    const timer = setTimeout(() => {
      setShowToast(false)
      navigate('/login');
    }, 2000);
    return () => clearTimeout(timer);
  }
},[showToast, navigate])



 const  toggleShowPassword =() =>{
  setShowPassword(prev => !prev)
}

const handleSubmit = async (e) =>{
  e.preventDefault();
  setError('');
  setIsSubmitting(true);

  try {
    const response = await fetch(`${API_URL}/api/user/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...formData,
        username: formData.username.trim(),
        email: formData.email.trim()
      })
    });
    const result = await response.json();

    if (!response.ok || !result.success) {
      setError(result.message || 'Unable to create your account.');
      return;
    }

    setShowToast(true);
  } catch {
    setError('Could not connect to the server. Make sure the backend is running.');
  } finally {
    setIsSubmitting(false);
  }
}

  
  return (
    <div className='min-h-screen flex items-center justify-center bg-[#1a120bfz] p-4'>
        {showToast && <AwesomeToast message="Sign Up Successful" icon={<FaCheckCircle />} /> }

        <div className='w-full max-w-md bg-gradient-to-r from-[#2D1B0E] to-[#4a372a] p-8 rounded-xl
        shadow-lg border-4 border-amber-700/30 transform transition-all duration-300 hover:shadow-2xl'>
          <h1 className='text-center text-amber-400 text-2xl font-bold'>Create Account</h1>
        

        <form onSubmit={handleSubmit}>
           <div className='relative flex items-center rounded-lg shadow bg-amber-900/25 py-2 px-2 gap-3 my-5'>
            <input type='text' name='username' placeholder='username' required className='w-75 text-amber-400 bg-transparent placeholder-amber-400 outline-none border-none focus:outline-none focus:ring-0'
            value={formData.username}  autoComplete="username" onChange={(e) => setFormData({...formData, username: e.target.value})} />
          </div>

          <div className='relative flex items-center rounded-lg shadow bg-amber-900/25 py-2 px-2 gap-3 my-5'>
             <input type='email' name='email' placeholder='email' required autoComplete='email' className='w-75 text-amber-400 bg-transparent placeholder-amber-400 outline-none border-none focus:outline-none focus:ring-0'
             value={formData.email} autoComplete="email"  onChange={(e) => setFormData({...formData, email: e.target.value})}/>
          </div>

         <div className='relative flex items-center rounded-lg shadow bg-amber-900/25 py-2 px-2 gap-3 my-5'>
             <input type={showPassword ? 'text' : 'password'}
              name='password' placeholder='password' className='w-75 text-amber-400 bg-transparent placeholder-amber-400 outline-none border-none focus:outline-none focus:ring-0'
             value={formData.password} autoComplete="new-password" minLength={8} required onChange={(e) => setFormData({...formData, password: e.target.value})}/>
             <button type='button' onClick={toggleShowPassword} className='absolute right-3 top-1/2 text-amber-400 transform -translate-y-1/2'>
                    {showPassword ?  <FaEyeSlash />: <FaEye />}
                  </button>
          </div>

          {error && <p role='alert' className='mt-3 text-sm text-red-300'>{error}</p>}

          <button type='submit' disabled={isSubmitting} className='flex items-center gap-2 bg-gradient-to-r from-amber-400 to-amber-600 shadow w-full text-black rounded-xl p-2 justify-center mt-4 font-bold
             hover:scale-105 duration-300 transition-transform'>
              {isSubmitting ? 'Creating account...' : 'Sign Up'}
             </button>

        </form>

      <div className='mt-6 text-center'>
        <Link to='/login' className='group inline-flex items-center text-amber-400 hover:text-amber-600 transition-all duration-300'>
        <FaArrowRight className='mr-2 transform  opacity-1 
         group-hover:opacity-100 transition-all duration-300 ' />
              <span className='transform group-hover:-translate-1 transition-all duration-300'>Back To Login</span>
        </Link>
        </div>

        </div>
    </div>
  )
}

export default SignUp;