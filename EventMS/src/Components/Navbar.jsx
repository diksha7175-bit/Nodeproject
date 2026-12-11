import React from 'react'
import { Link, useNavigate } from 'react-router' // Imported from react-router-dom
 




const Navbar = () => {
  
const token=localStorage.getItem("token")
  return (
    <nav className="bg-white/80 backdrop-blur-md sticky relative w-full border-b border-slate-100 h-20 z-50 shadow-[0_2px_15px_rgba(0,0,0,0.01)]">
      <div className="max-w-screen-xl h-full flex items-center justify-between mx-auto px-6 sm:px-8">
        
        {/* LEFT SECTION (Logo) */}
        <Link to="/" className="flex items-center space-x-2.5 group">
          <div className="p-2 bg-blue-50 text-blue-600 rounded-xl group-hover:scale-105 transition-transform">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
            </svg>
          </div>
          <span className="self-center text-xl font-black text-slate-800 tracking-tight capitalize transition-colors">
            vlog
          </span>
        </Link>

        {/* MIDDLE SECTION */}
        <div className="hidden md:block">
          <ul className="font-semibold text-sm text-slate-600 flex items-center space-x-10">
            <li><Link to="/" className="hover:text-blue-600 transition-colors py-2 block">Home</Link></li>
            <li><Link to="/about" className="hover:text-blue-600 transition-colors py-2 block">About</Link></li>
            <li><Link to="/contact" className="hover:text-blue-600 transition-colors py-2 block">Contact</Link></li>
          </ul>
        </div>

        {/* RIGHT SECTION (Auth Buttons switches instantly now) */}
        <div className="flex items-center gap-3">
          
            <>
             
            
                
            
              <button 
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-wide transition-all shadow-sm active:scale-95 cursor-pointer" 
                
              >
                Log out
              </button>
             
          
        {
          token ? (
             <Link to="/Signup">
                <button className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-wide transition-all shadow-sm active:scale-95 cursor-pointer">
                  Sign up
                </button>
               </Link>
          ):(
            <Link to="/Signup">
                <button className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold tracking-wide transition-all shadow-sm active:scale-95 cursor-pointer">
                  Dashboard
                </button>
               </Link>
          )
        }
             </>
        
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
