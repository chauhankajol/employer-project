import React, { useContext } from "react";
import { Authcontext } from "../../context/Authprovider";

const Alltask = () => {

const [userdata,setUserdata] = useContext(Authcontext)
console.log(userdata.employees)
  return (
    <div className="mt-4">

<div className="bg-red-400 mb-2 py-4 px-4 flex justify-between  rounded overflow-auto">
          <h2>username</h2>
          <h3>title</h3>
           <h4>status</h4>
          <h4>active</h4>
          <h4>Failed</h4>
          <h4>Newtask</h4>
          <h4>Completed</h4>
        </div>

      {
        userdata?.employees?.map((e,id)=>{
   return <div className="bg-red-400 mb-2 py-4 px-4 flex justify-between  rounded overflow-auto "key={id}>
          <h2 className="w-1/5 bg-amber-300">{e.name}</h2>
          <h3 className="w-1/5 bg-amber-300">{e.title}</h3>
           <h4 className="w-1/5 bg-amber-300">status</h4>
          <h4 className="w-1/5 bg-amber-300">{e.active}</h4>
          <h4 className="w-1/5 bg-amber-300">{e.failed}</h4>
          <h4 className="w-1/5 bg-amber-300">{e.newtask}</h4>
          <h4 className="w-1/5 bg-amber-300">{e.completed}</h4>
        </div>
        })
      }
    
    </div>
  );
};

export default Alltask;
