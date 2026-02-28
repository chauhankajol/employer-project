import React from "react";

const TaskNumberList = ({ data }) => {
  console.log(data);
  return (
    <div className="flex justify-between">
      <div className="bg-red-500 flex items-center justify-center w-[23%] p-10 rounded-2xl mt-6 flex justify-between  gap-4">
        <h4 className=" font-medium ">{data.newtask}</h4>
        <h5>New Task</h5>
      </div>
      <div className="bg-yellow-500 flex items-center justify-center w-[23%] p-10 rounded-2xl mt-6 flex justify-between gap-4">
        <h4 className=" font-medium  ">{data.completed}</h4>
        <h5>Completed Task</h5>
      </div> gap-4

      <div className="bg-blue-500 flex items-center justify-center w-[23%] p-10 rounded-2xl mt-6 flex justify-between gap-4">
        <h4 className=" font-medium  " text-red-600>{data.active}</h4>
        <h5>Active Task</h5>
      </div>

      <div className="bg-green-400 flex items-center justify-center w-[23%] p-10 rounded-2xl mt-6 flex justify-between gap-4">
        <h4 className=" font-medium ">{data.failed}</h4>
        <h5>Failed Task</h5>
      </div>
    </div>
  );
};

export default TaskNumberList;
