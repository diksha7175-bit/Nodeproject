import React, { useEffect } from 'react'
import {useForm} from 'react-hook-form'

const CreateEvent = () => {
     const {register,handleSubmit,formState:{errors}}=useForm()
 
   
        const func=(data)=>{
         fetch(`${import.meta.env.VITE_BaseUrl}/eventmanage`,{
            method:"POST",
              headers:{
         "Content-Type":"application/json"
      },
       body: JSON.stringify({
       
        title: data.title,
       description : data.description,
       category:data.category,
       date:data.date,
       location:data.location

        
        
      }),
         })
           .then((res) => res.json())
           .then((result) => {
            
              console.log("data",result)
               if (result.success) {
              alert("successful")
               
             }
           })
        }
   
    

     
  return (
    <>
     <div className=' w-full m-auto     '>
      
      <h1 className=' text-3xl text-center pt-10'>Create New Event</h1>
       <form onSubmit={handleSubmit(func)}  className="mx-auto mt-14 max-w-xl sm:mt-20">
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
            
            {/* First Name Input */}
            <div>
              <label  className="block text-sm/6 font-semibold text-gray-900">Title</label>
              <div className="mt-2.5">
                <input   type="text"   className="block w-full  rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-indigo-600" {...register("title",{
                  required:{
                    value:true,
                    message:"Title  is required"
                  },
                  pattern:{
                    value:/^[A-Za-z ]+$/,
              message:"only alphabets are allowed"
                  }
                })} />
               
              </div>
              {errors.title &&<span className="text-red-500 text-xs mt-1 block">{errors.title.message}</span>}
             
            </div>

            {/* Last Name Input */}
            <div>
              <label htmlFor="Email" className="block text-sm/6 font-semibold text-gray-900">description</label>
              <div className="mt-2.5">
                {/* Galti Theek Ki: value={formdata.last_name} add kiya */}
                <input id="Email" type="text"  className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-indigo-600" {...register("description",{
                  required:{
                    value:true,
                    message:"  description is required"
                  },
                
                })}  />
                {/* Galti Theek Ki: error.lerror check kiya */}
               
              </div>
               {errors.description &&<span className="text-red-500 text-xs mt-1 block">{errors.description.message}</span>}
            </div>
            

            {/* Email Input */}
              <div className="sm:col-span-2">
              <label htmlFor="Department" className="block text-sm/6 font-semibold text-gray-900">category</label>
              <div className="mt-2.5">
                <div className="flex rounded-md bg-white outline-1 -outline-offset-1 outline-gray-300 h-9">
                 <select 
  name="Department" 
  className='w-full bg-transparent px-2' 
  {...register("category", { required: "category is required" })}
  defaultValue="" 
>
  
  <option value="" disabled hidden>Festival/Cultural</option> 
  <option value="Human Resource">Workshop/Semminar</option>
  <option value="Finance&Accounting">Music/Concerts</option>
  <option value="sale Department">Comedy</option>
  <option value="sale Department">Sports</option>
</select>

                </div>
                 
      
              </div>
               {errors.category &&<span className="text-red-500 text-xs mt-1 block">{errors.category.message}</span>}
              
            </div>

            {/* Phone Number Input */}
            <div className="sm:col-span-2">
              <label htmlFor="Phone-number" className="block text-sm/6 font-semibold text-gray-900">date</label>
              <div className="mt-2.5">
                <div className="flex rounded-md bg-white outline-1 -outline-offset-1 outline-gray-300">
                  <input id="Phone number" type="text"  placeholder="123-456-7890" className="block min-w-0 grow py-1.5 pr-3 pl-3 text-base text-gray-900 focus:outline-none" {...register("date",{
                    required:{
                      value:true,
                      message:"date number is required"
                    },
                    pattern:{
                      value:/^[0-9\-+() ]{6,15}$/ ,
                      message:"only digits are allowed"
                    }
                  })}  />
                </div>
                 {errors.date &&<span className="text-red-500 text-xs mt-1 block">{errors.date.message}</span>}
                 
      
              </div>
              
            </div>
             <div>
              <label htmlFor="Designation" className="block text-sm/6 font-semibold text-gray-900">location</label>
              <div className="mt-2.5">
                <input  id="Employee-name" type="text"   className="block w-full rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-indigo-600" {...register("location",{
                  required:{
                    value:true,
                    message:"locatin is required"
                  },
                 
                })} />
               
              </div>
              {errors.location &&<span className="text-red-500 text-xs mt-1 block">{errors.location.message}</span>}
             
            </div>
            
           
            </div>
          
          <div className="mt-10">
            <button type="submit" className="block w-full pt-5 rounded-md bg-blue-600 px-3.5 py-2.5 text-center text-xl font-semibold text-white shadow-xs hover:bg-green-500">
              Create
            </button>
           
          </div>
        </form>
        
    </div>
    </>
  )

}
export default CreateEvent
