import React, { useContext, useState } from "react";
import { Authcontext } from "../../context/Authprovider";

const Adminpanel = () => {
 const [userdata,setUserdata] = useContext(Authcontext)
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [assign, setAssign] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [task, setTask] = useState({});

  const submithandler = (e) => {
  e.preventDefault();

  const newTask = {
    title,
    date,
    category,
    description,
    active: true,
    failed: false,
    complete: false,
    newTask: true,
  };

  const updatedEmployees = userdata.employees.map((emp) => {
    if (emp.name === assign) {
      return {
        ...emp,
        tasks: [...emp.tasks, newTask],
      };
    }
    return emp;
  });

  setUserdata({
    ...userdata,
    employees: updatedEmployees,
  });

  setTitle("");
  setDate("");
  setAssign("");
  setCategory("");
  setDescription("");
};

  return (
    <div className="bg-[#1c1c1c] text-amber-50 m-auto w-[70%] mt-10 bg-pink-300 ">
      <form
        onSubmit={(e) => {
          submithandler(e);
        }}
      >
        <div className="flex justify-between p-4 ">
          <div>
            <h3>Task</h3>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="enter your task"
              className="border border-amber-50 rounded-sm outline-none"
            />
            <h1>Date</h1>
            <input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              type="date"
              className="border border-amber-50 rounded-sm text-amber-50 outline-none"
            />
            <h3>Assign to</h3>
            <input
              value={assign}
              onChange={(e) => setAssign(e.target.value)}
              type="text"
              placeholder="employeename"
              className="border border-amber-50 rounded-sm outline-none"
            />
            <h3>Category</h3>
            <input
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              type="text"
              placeholder="design dev etc"
              className="border border-amber-50 rounded-sm outline-none"
            />
          </div>
          <div>
            <h3>Description</h3>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              type="text"
              placeholder="Enter Your Description"
              col="60"
              row="40"
              className="border border-amber-50 rounded-sm outline-none"
            ></textarea>
            <div className="flex justify-center items-center rounded ">
              <button className="bg-amber-100 text-black w-full rounded m-2">
                Create Task
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Adminpanel;
