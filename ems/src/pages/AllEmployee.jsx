import React from 'react'
import { Link, useParams } from 'react-router'
import { useEffect,useState } from 'react'

const AllEmployee = () => {
  // 'edit' state mein us employee ka poora data store hoga jise update karna hai
  const [edit, setedit] = useState(null);
  const [employee, setemployee] = useState([]);

  // Delete Employee
  const deleteEmp = (empId) => {
    fetch(`${import.meta.env.VITE_BaseUrl}Delete/${empId}`, { method: "DELETE" })
      .then((res) => res.json())
      .then((result) => {
        if (result.success) {
          setemployee((prev) => prev.filter((items) => items._id !== empId));
        }
      })
      .catch((error) => console.log("error", error));
  };

  // Form submit hone par backend API ko updated data bhejne ka function
  const updateEmp = (e) => {
    e.preventDefault();
    fetch(`${import.meta.env.VITE_BaseUrl}Update/${edit._id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fullname: edit.fullname,
        email: edit.email,
        phonenumber: edit.phonenumber,
        salary: Number(edit.salary),
        designation: edit.designation,
      }),
    })
      .then((res) => res.json())
      .then((result) => {
        console.log("update=", result);
        if (result.success) {
          // Screen par list ko naye data se update karein
          setemployee((prev) =>
            prev.map((emp) => (emp._id === edit._id ? result.data : emp))
          );
          setedit(null); // Form band karke wapas cards dikhayein
        }
      })
      .catch((error) => console.log("error", error));
  };

  // Sabhi employees ka data laane ke liye
  useEffect(() => {
    fetch(`${import.meta.env.VITE_BaseUrl}allemp`)
      .then((res) => res.json())
      .then((result) => {
        if (result.success) {
          setemployee(result.data);
        }
      })
      .catch((error) => console.log("error", error));
  }, []);

  return (
    <div className="p-4">
      {edit ? (
        /* ================= 1. UPDATE INPUTS FORM (Click karne par yeh khulega) ================= */
        <form
          onSubmit={updateEmp}
          className="max-w-md w-full bg-white rounded-2xl my-10 shadow-lg border border-slate-200 p-6 mx-auto space-y-4"
        >
          <h2 className="text-xl font-bold text-slate-800 text-center mb-4">
            Edit Employee Details
          </h2>

          {/* Fullname Input */}
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={edit.fullname || ""}
              onChange={(e) => setedit({ ...edit, fullname: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
              required
            />
          </div>

          {/* Email Input */}
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
              Email
            </label>
            <input
              type="email"
              value={edit.email || ""}
              onChange={(e) => setedit({ ...edit, email: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
              required
            />
          </div>

          {/* Phone Number Input */}
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
              Phone Number
            </label>
            <input
              type="number"
              value={edit.phonenumber || ""}
              onChange={(e) => setedit({ ...edit, phonenumber: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
              required
            />
          </div>

          {/* Salary Input */}
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
              Salary
            </label>
            <input
              type="number"
              value={edit.salary || ""}
              onChange={(e) => setedit({ ...edit, salary: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
              required
            />
          </div>

          {/* Designation Input */}
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase mb-1">
              Designation
            </label>
            <input
              type="text"
              value={edit.designation || ""}
              onChange={(e) => setedit({ ...edit, designation: e.target.value })}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:outline-none focus:border-indigo-500"
              required
            />
          </div>

          {/* Save & Cancel Buttons */}
          <div className="flex gap-3 pt-3">
            <button
              type="submit"
              className="w-1/2 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl shadow-sm transition-all cursor-pointer"
            >
              Save Update
            </button>
            <button
              type="button"
              onClick={() => setedit(null)}
              className="w-1/2 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-700 text-sm font-bold rounded-xl transition-all cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        /* ================= 2. EMPLOYEE CARDS LIST ================= */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {employee.map((items) => (
            <div
              key={items._id}
              className="w-full bg-slate-100 rounded-2xl my-4 shadow-md hover:shadow-xl transition-all duration-300 border border-slate-200 p-6 flex flex-col items-center text-center"
            >
              {/* TOP IMAGE */}
              <div className="w-28 h-28 rounded-full bg-slate-50 ring-4 ring-indigo-100 overflow-hidden mb-4">
               <img 
      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300" 
     src={`https://api.dicebear.com/10.x/initials/svg?seed=${items.fullname}`} 
      alt="avatar" 
    />
    </div>

              {/* DETAILS */}
              <div className="w-full space-y-2">
                <h2 className="text-2xl font-bold text-slate-800">{items.fullname}</h2>
                <p className="text-sm font-semibold text-indigo-600 break-all">{items.email}</p>

                <div className="pt-3 pb-4 border-t border-slate-200 text-sm text-slate-600 space-y-1.5 text-left px-2">
                  <p><b className="text-slate-800">Phone:</b> {items.phonenumber}</p>
                  <p><b className="text-slate-800">Salary:</b> {items.salary}</p>
                  <p><b className="text-slate-800">Designation:</b> {items.designation}</p>
                </div>

                {/* BUTTONS */}
                <div className="flex flex-col gap-2 pt-2">
                  <Link to={`/SingleEmp/${items._id}`}>
                    <button className="w-full py-2 text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-sm cursor-pointer">
                      View Employee
                    </button>
                  </Link>

                  <div className="flex gap-2">
                    {/* Update button par click karte hi 'setedit(items)' chalega aur input boxes khul jayenge */}
                    <button
                      onClick={() => setedit(items)}
                      className="w-1/2 py-2 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-sm cursor-pointer"
                    >
                      Update
                    </button>

                    <button
                      onClick={() => deleteEmp(items._id)}
                      className="w-1/2 py-2 text-sm font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl shadow-sm cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AllEmployee;
