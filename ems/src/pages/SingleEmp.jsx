import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router'; // 1. FIX: react-router-dom se import kiya

const SingleEmp = () => {
  const { id } = useParams();
  const [selectemp, setselectemp] = useState(null);

  useEffect(() => {
    // 2. FIX: Function ko define kiya
    const singleEmp = (empId) => {
      fetch(`${import.meta.env.VITE_BaseUrl}single/${empId}`)
        .then((res) => res.json())
        .then((result) => {
          console.log("htp", result);
          if (result.success) {
            setselectemp(result.data[0]);
            console.log("select=",selectemp)
          }
        })
        .catch((error) => {
          console.log("error", error);
        });
    };

    // 3. FIX: Function ko call kiya (sabse zaroori step)
    if (id) {
      singleEmp(id);
    }
  }, [id]); // 4. FIX: Dependency array mein 'id' add kiya

  console.log("hh", selectemp);

  return (
    <>
      { selectemp ? (
        <div className="max-w-200 h-95 w-full bg-slate-100 rounded-2xl my-30 shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100 p-6 mx-auto group">
  
  {/* Flex container jo left-image aur right-description ko ek row mein alignment dega */}
  <div className="flex flex-col sm:flex-row items-center gap-50">
    
    {/* LEFT IMAGES SECTION */}
    <div className="flex-shrink-0">
      <div className="flex items-center justify-center rounded-full w-3/4 h-50 my-10 bg-slate-50 ml-17 ring-4 ring-indigo-50 group-hover:ring-indigo-100 transition-all overflow-hidden">
        <img 
          className="w-full h-full object-cover transform  group-hover:scale-105 transition-transform duration-300" 
          src={`https://api.dicebear.com/10.x/initials/svg?seed=${selectemp.fullname}`} 
          alt="avatar" 
        />
      </div>
    </div>

    {/* RIGHT DESCRIPTION SECTION */}
    <div className="flex-grow  flex-wraptext-center sm:text-left space-y-1 w-full">
      {/* Name */}
      <h2 className="text-2xl font-bold text-slate-800 tracking-tight group-hover:text-indigo-600 transition-colors">
        {selectemp.fullname}
      </h2>
      
      {/* Designation */}
      <p className="text-md font-semibold text-indigo-600 uppercase tracking-wider">
       Id: {selectemp._id}
      </p>
      
      {/* Email */}
      <p className="text-sm font-medium text-slate-500 pb-3 truncate max-w-[200px]">
      <b className='text-black'> Email:</b>  {selectemp.email}
      </p>
       <p className="text-sm font-medium text-slate-500 pb-3 truncate max-w-[200px]">
      <b className='text-black'> Department:</b>  {selectemp.designation}
      </p>
      {/* phone number*/}
       <p className="text-sm font-medium text-slate-500 pb-3 truncate max-w-[200px]">
      <b className='text-black'>Phone no: </b>  {selectemp.phonenumber}
      </p>
      
      {/* Add To Cart Button */}
   <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer">
  {/* Modern Eye (View) Icon */}
  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
  </svg>
  View Employee
</button>

    </div>

  </div>
</div>
      ) : (
        <p className="text-sm font-semibold text-slate-400">Loading employee details...</p>
      )}
  </>
  );
};

export default SingleEmp;
