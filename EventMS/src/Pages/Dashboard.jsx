import React, { useEffect } from 'react'
import { useNavigate } from 'react-router';
import {useForm} from 'react-hook-form'




const Dashboard = () => {
    const navigate=useNavigate()

  
 

  return (
  
    <div className="min-h-screen bg-gray-50 p-6">
      
      <div className="max-w-7xl mx-auto mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-sm text-gray-500">Hello! Welcome back to EventMS</p>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search anything..."
            className="px-4 py-2 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:border-orange-400"
          />
          <button onClick={()=>navigate("/create")} className="px-4 py-2 bg-blue-400 text-white text-sm font-medium rounded-full hover:bg-blue-600 transition">
            + Create Event
          </button>
        </div>
      </div>

      {/* Main Grid (Left 8 Cols + Right 4 Cols, No Left Sidebar) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT & CENTER SECTION (8 Columns) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Top 3 Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
             
              <div>
                <p className="text-xs text-gray-500">Upcoming Events</p>
                <h2 className="text-2xl font-bold text-gray-800">345</h2>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
             
              <div>
                <p className="text-xs text-gray-500">Total Bookings</p>
                <h2 className="text-2xl font-bold text-gray-800">1,798</h2>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4">
            
              <div>
                <p className="text-xs text-gray-500">Tickets Sold</p>
                <h2 className="text-2xl font-bold text-gray-800">1,250</h2>
              </div>
            </div>
          </div>

        
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
           
            <div className="md:col-span-5 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-gray-800">Ticket Sales</h3>
                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">This Week</span>
              </div>

              <div className="flex flex-col items-center justify-center my-4">
                <div className="w-32 h-32 rounded-full border-[12px] border-blue-500 flex flex-col items-center justify-center">
                  <span className="text-xs text-gray-400">Total Ticket</span>
                  <span className="text-xl font-bold text-gray-800">2,780</span>
                </div>
              </div>

              <div className="space-y-2 text-sm mt-4">
                <div className="flex justify-between">
                  <span className="text-gray-500">Sold Out</span>
                  <span className="font-semibold text-gray-800">1,251 (45%)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Fully Booked</span>
                  <span className="font-semibold text-gray-800">834 (30%)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Available</span>
                  <span className="font-semibold text-gray-800">695 (25%)</span>
                </div>
              </div>
            </div>

            {/* Sales Revenue Card */}
            <div className="md:col-span-7 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-gray-800">Sales Revenue</h3>
                  <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded">Last 8 Months</span>
                </div>
                <p className="text-xs text-gray-400">Total Revenue</p>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">$348,805</h2>
              </div>

              {/* Simple Bar Chart Visual */}
              <div className="flex items-end justify-between gap-2 h-40 pt-4 border-b border-gray-100">
                {[40, 65, 50, 85, 60, 95, 55, 75].map((height, idx) => (
                  <div key={idx} className="w-full flex flex-col items-center gap-2">
                    <div
                      style={{ height: `${height}%` }}
                      className={`w-full max-w-[24px] rounded-t-md ${
                        idx === 5 ? "bg-orange-500" : "bg-orange-200"
                      }`}
                    ></div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-xs text-gray-400 mt-2">
                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span>
                <span>May</span><span>Jun</span><span>Jul</span><span>Aug</span>
              </div>
            </div>
          </div>

          {/* Popular Events Progress Bars */}
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-gray-800">Popular Events</h3>
              <span className="text-xs text-gray-400">Popular</span>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-600 font-medium">Music</span>
                  <span className="text-gray-500">40% (20,000 Events)</span>
                </div>
               
              </div>

           

              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-600 font-medium">Fashion</span>
                  <span className="text-gray-500">15% (12,500 Events)</span>
                </div>
               
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION: Upcoming Event Card (4 Columns) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-4">Upcoming Event</h3>

            {/* Event Banner */}
            <div className="h-44 rounded-xl bg-gradient-to-r from-blue-400 to-amber-500 mb-4 flex items-end p-4 text-white">
              <span className="bg-white/20 backdrop-blur-sm text-xs px-3 py-1 rounded-full">
                Music Festival
              </span>
            </div>

            <h4 className="font-bold text-gray-800 text-lg">
              Rhythm & Beats Music Festival
            </h4>
            <p className="text-xs text-gray-400 mt-1">Sunset Park, Los Angeles, CA</p>
            <p className="text-sm text-gray-500 mt-3 leading-relaxed">
              Immerse yourself in electrifying performances by top artists and live bands.
            </p>

            <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-100">
              <div>
                <p className="text-xs text-gray-400">Date & Time</p>
                <p className="text-sm font-semibold text-gray-700">Apr 20, 2029 • 12:00 PM</p>
              </div>
              <button className="px-4 py-2 bg-blue-500 text-white text-xs font-medium rounded-lg hover:bg-blue-600 transition">
                View Details
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>

  )
}

export default Dashboard

