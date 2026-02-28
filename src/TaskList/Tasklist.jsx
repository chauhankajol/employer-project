import React from "react";
import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";

const Tasklist = ({ data }) => {
  console.log(data);
  return (
    <div
      id="task"
      className="bg-amber-700  p-4 m-2 mt-10 rounded-2xl h-[55%] flex overflow-x-auto gap-10 "
    >
   {data.tasks.map((elem,id)=>{
      if(elem.active){
       return <AcceptTask key={id} data={elem}/>
      }
       if(elem.newtask){
       return <NewTask key={id} data={elem}/>
      }
       if(elem.completed){
       return <CompleteTask key={id} data={elem}/>
      }
       if(elem.failed){
       return <div className="bg-red-500" ><FailedTask key={id} data={elem} /></div>
      }

   })}
      
    </div>
  );
};

export default Tasklist;
