import React, { useState } from 'react';
import { Link} from 'react-router'; 
import {useForm} from 'react-hook-form'
import { useNavigate } from 'react-router';

const Signup = () => {
  const navigate=useNavigate()
  const {register,handleSubmit,formState:{errors}}=useForm()
const [loading,setloading]=useState(false)
 
 

  const signup = (data) => {
   
    setloading(true);

  
    fetch(`${import.meta.env.VITE_BaseUrl}/signup`,{method:"POST",
      headers:{
         "Content-Type":"application/json"
      },
       body: JSON.stringify({
        username: data.username,
        email: data.email,
        password: data.password,
        role: data.role,
        
      }),
    })
   

  
      .then((res) => res.json())
      .then((result) => {
        console.log("result=", result);
        if (result.success) {
          alert("successful")
          navigate("/Login")
        } 
      })
      .catch((error) => {
        console.log("error", error);
        alert("Server error occurred!");
      })
      .finally(() => {
        setloading(false);
      });
  };

  return (
     <div className="min-h-screen bg-slate-50/50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
  <div className="sm:mx-auto sm:w-full sm:max-w-md">
    
    {/* ================= CONTAINER CARD ================= */}
    <div className="bg-white py-10 px-6 sm:px-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(99,102,241,0.06)] border border-slate-100 transition-all duration-500 relative overflow-hidden group">
      
      {/* Top Graphic Gradient Accenting Strip */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

      {/* Header Info Section */}
      <div className="text-center mb-8">
        <div className="inline-flex p-3 bg-indigo-50 text-indigo-600 rounded-2xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-inner">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7.5v3m0 0v3m0-3h3m-3 0h-3m-2.25-4.125a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0zM4 19.235v-.11a6.375 6.375 0 0 1 12.75 0v.109A12.318 12.318 0 0 1 10.374 21c-2.331 0-4.512-.645-6.374-1.766z" />
          </svg>
        </div>
        <h2 className="text-2xl font-black text-slate-800 tracking-tight">
          Sign up!
        </h2>
      
      </div>

      {/* ================= FORM ENTRY FIELDS ================= */}
      <form onSubmit={handleSubmit(signup)} className="space-y-5">
        
        {/* Full Name Input Column */}
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Full Name
          </label>
          <input 
            type="text" 
            placeholder='Enter your full name'
            className="block w-full rounded-2xl border border-slate-200 bg-slate-50/60 py-3.5 px-5 text-slate-800 font-semibold placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100/50 transition-all duration-200 text-sm"
            {...register("username", { required:{
              value:true,
              message:"Full Name is required"
             },
            pattern:{
                    value:/^[A-Za-z ]+$/,
              message:"only alphabets are allowed"
                  }  })} 
          />
          {errors.username && <span className="text-xs font-bold text-rose-500 mt-1.5 block">{errors.username.message}</span>}
        </div>

        {/* Email Address Input Column */}
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Email Address
          </label>
          <input 
            type="email" /* Changed from text to email for browser validation compatibility */
            placeholder='name@example.com' 
            className="block w-full rounded-2xl border border-slate-200 bg-slate-50/60 py-3.5 px-5 text-slate-800 font-semibold placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100/50 transition-all duration-200 text-sm"
            {...register("email", { required:{
                    value:true,
                    message:"Email is required"
                  },
                  pattern:{
                    value:"^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
                    message:"Invaild email"

                  }
             })}
          />
          {errors.email && <span className="text-xs font-bold text-rose-500 mt-1.5 block">{errors.email.message}</span>}
        </div>

        {/* Password Input Column */}
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
            Password
          </label>
          <input 
            type="password" 
            placeholder='Min. 8 characters'
            className="block w-full rounded-2xl border border-slate-200 bg-slate-50/60 py-3.5 px-5 text-slate-800 font-semibold placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100/50 transition-all duration-200 text-sm"
            {...register("password", { required: {
                    value:true,
                    message:"Password is required"
                  },
                 
                minLength: 8})} 
          />
          {errors.password && <span className="text-xs font-bold text-rose-500 mt-1.5 block">{errors.password.message}</span>}
        </div>
             <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Role
            </label>
            <select className="w-full border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"  {...register("role", { required: {
                    value:true,
                    message:"ROle is required"
                  }
                 
               })} >
                   {errors.role && <span className="text-xs font-bold text-rose-500 mt-1.5 block">{errors.role.message}</span>}
              <option value="Student">Student</option>
              <option value="Admin">Admin</option>
            </select>
          </div>

        {/* ================= SUBMIT CTA ACTION BUTTON ================= */}
        <div className="pt-2">
          <button 
            type="submit" 
            className="w-full flex items-center justify-center py-3.5 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-md shadow-indigo-100 hover:shadow-indigo-200 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer uppercase tracking-wider text-xs"
          >
           {`${loading?"Creating..":"Create Account"}`}
          </button>
        </div>

      </form>
    </div>

  </div>
</div>

  );
};

export default Signup;
