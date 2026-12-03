import React, { useEffect, useState } from 'react'
import { FaCheckCircle, FaEyeSlash, FaUser, FaEye, FaLock, FaArrowRight, FaUserPlus } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

const Login = ({ onLoginSuccess }) => {

  const [showToast, setShowToast] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState(
    {
      email:'',
      password:'',
      rememberMe:false
    }
  );

  useEffect(() => {
    const rememberedEmail = localStorage.getItem('rememberedEmail') || '';
    setFormData((previous) => ({
      ...previous,
      email: rememberedEmail,
      rememberMe: Boolean(rememberedEmail)
    }));
    localStorage.removeItem('loginData');
  }, []);


  const handleChange = ({target: {name, value, type, checked }}) =>{
    setFormData (prev =>({...prev, [name] : type === 'checkbox' ? checked: value}) )
  }


  const handleSubmit = async (e) =>{
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/api/user/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email.trim(),
          password: formData.password
        })
      });
      const result = await response.json();

      if (!response.ok || !result.success || !result.token) {
        setError(result.message || 'Unable to sign in. Please check your details.');
        return;
      }

      if (formData.rememberMe) {
        localStorage.setItem('rememberedEmail', formData.email.trim());
      } else {
        localStorage.removeItem('rememberedEmail');
      }
      setShowToast(true);
      onLoginSuccess(result.token);
    } catch {
      setError('Could not connect to the server. Make sure the backend is running.');
    } finally {
      setIsSubmitting(false);
    }
  };

const toggleshowPassword = () =>{
  setShowPassword(prev => !prev);

  }

  return (
    <div className='space-y-6 relative'>
      <div className={`fixed top-4 right-4 z-50 transition-all duration-300
         ${showToast ? 'traslate-y-0 opacity-100':'-translate-y-20 opacity-0'}`}>
         
         <div className='bg-green-600 text-white px-4 py-3 rounded-md shadow-lg flex items-center gap-2 text-sm '>
          <FaCheckCircle className='flex-shrink-0'/>
          <span>Login successful!</span>
         </div>
      </div>
      
    

    <form onSubmit={handleSubmit}>
    <div className='relative flex items-center rounded-lg shadow bg-amber-900/25 py-2 px-2 gap-3 my-5'>
      <FaUser className='text-amber-400' />   
      <input type='text' 
      type='email'
      placeholder='email' 
      name='email'
      autoComplete='email'
      required
      className='w-75 text-amber-400 bg-transparent placeholder-amber-400 outline-none border-none focus:outline-none focus:ring-0'
       onChange={handleChange}
        value={formData.email}
        /> 
   </div>

   <div className='relative flex items-center rounded-lg shadow bg-amber-900/25 py-2 px-2 gap-3 '>
       <FaLock className='text-amber-400' />
      <input type={showPassword ? 'text' : 'password'}
       placeholder='password' 
       name='password'
       autoComplete='current-password'
       required
        className='w-75 bg-transparent text-amber-400 placeholder-amber-400 outline-none border-none focus:outline-none focus:ring-0' 
        onChange={handleChange} 
        value={formData.password}
        />

      <button
        type='button'
        onClick={toggleshowPassword}
        aria-label={showPassword ? 'Hide password' : 'Show password'}
        aria-pressed={showPassword}
        className='absolute right-3 top-1/2 text-amber-400 transform -translate-y-1/2'
      >
       {showPassword ?  <FaEyeSlash />: <FaEye />}
      </button>
    </div>

    {error && <p role='alert' className='mt-3 text-sm text-red-300'>{error}</p>}

    <div className='mt-2 flex gap-2 items-center ml-1'>
      <label className='flex items-center'>
        <input type='checkbox' name='rememberMe' onChange={handleChange} checked={formData.rememberMe} className='form-checkbox rounded w-5 h-4 text-amber-400 rounded focus:ring-amber-600'/>
      </label>
      <span className='text-amber-100'>Remember me</span>
    </div>
 
   <button type='submit' disabled={isSubmitting} className='flex items-center gap-2 bg-gradient-to-r from-amber-400 to-amber-600 shadow w-full text-black rounded-xl p-2 justify-center mt-4 font-bold
   hover:scale-105 duration-300 transition-transform'>
    {isSubmitting ? 'Signing in...' : 'Sign in'} {!isSubmitting && <FaArrowRight />}
   </button>
  </form>

  <div className='text-center'>
    <Link to='/signUp' className='inline-flex items-center gap-2 text-amber-400 hover:text-amber-600 transition-colors'>
    <FaUserPlus /> Create New Account
    </Link>

  </div>
    </div>
  )
}

export default Login