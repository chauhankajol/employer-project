import React from "react";

const AcceptTask = ({data}) => {
  return (
    <div>
      <div className="flex flex-shrink-0  h-full ">
        <div className="bg-amber-400   rounded-2xl w-[22vw] p-5 ">
          <div className="flex justify-between ">
            <h4 className="text-base font-semibold bg-red-500 p-1 rounded">
        {data.category}
            </h4>
            <h6 className="text-xs font-semibold">{data.title}</h6>
          </div>
          <h6 className=" font-medium mt-3"> {data.date}</h6>
          <p className="text-xs ">
           {data.description}
          </p>
          <div className="flex justify-between mt-3">
            <button className="px-1 py-2 bg-green-400 text-sm gap-6">Mark as Completed</button>
            <button className="px-1 py-2 bg-red-500 text-sm gap-6">Mark as Pass</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AcceptTask;
