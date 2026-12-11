import React, { useEffect, useState } from 'react';
import Navbar from '../Components/Navbar';
import Login from './Login';

const Event = () => {
  const [event, setevent] = useState([]);

  
    // 1. FIX: Backtick ko URL ke baad band kiya aur { method: "POST" } ko alag object banaya
    // (Note: Agar backend mein GET route hai, toh comma aur { method: "POST" } hata dein)
    useEffect(() => {
       fetch(`${import.meta.env.VITE_BaseUrl}/allevent`)
         .then((res) => res.json())
         .then((result) => {
          
            console.log("data",result)
             if (result.success) {
             setevent(result.data);
             
           }
         })
 }, []);

 const booking=(id)=>{
  const token=localStorage.getItem("token")
   if(!token){
    alert("please signup first,becouse you connot make a booking without signup.")
   }else{
    alert("booking successful")
   }
 }

 
  return (
   <>
   
        
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto p-6">
  {event && event.length > 0 ? (
    event.map((items) => {
      

      return (
        <div
          key={items._id}
          className="bg-white rounded-3xl border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(99,102,241,0.08)] transition-all duration-300 overflow-hidden flex flex-col group"
        >
          
          <div className="relative h-52 w-full overflow-hidden bg-slate-100">
     <img 
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
     src={items.image}
      alt="image"
    />   
            
            <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl shadow-sm border border-slate-100">
              <span className="text-xs font-black text-indigo-600">
                {items.price ? `₹${items.price}` : "Free"}
              </span>
            </div>
          </div>

          
          <div className="p-6 flex flex-col flex-grow justify-between space-y-4">
            
            {/* Title & Description */}
            <div>
              <h3 className="text-lg font-black text-slate-800 tracking-tight line-clamp-1 group-hover:text-indigo-600 transition-colors">
                {items.title}
              </h3>
              <p className="text-xs font-medium text-slate-500 mt-1.5 line-clamp-2 leading-relaxed">
                {items.description || "Join us for an amazing experience filled with networking, learning, and fun activities."}
              </p>
            </div>

      
            <div className="pt-4 border-t border-slate-100 space-y-2 text-xs font-semibold text-slate-600">
              
              
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                </span>
                <span className="truncate">{items.time || "10:00 AM - 04:00 PM"}</span>
              </div>

              {/* Location Row */}
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-rose-50 text-rose-600 rounded-lg">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                  </svg>
                </span>
                <span className="truncate">{items.location || "City Convention Center"}</span>
              </div>

            </div>

            
            <button onClick={()=>booking(items._id)} className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-sm shadow-indigo-100 transition-all active:scale-95 cursor-pointer">
              Book Ticket
            </button>

          </div>
        </div>
      );
    })
  ) : (
    <p className="col-span-full text-center text-slate-400 text-sm font-bold py-10">
      No events available right now.
    </p>
  )}
</div>

      
    ) : (
      <p className="text-center text-slate-400 text-sm font-semibold">
        Loading events...
      </p>
    )
 
   </>
  );
};

export default Event;
