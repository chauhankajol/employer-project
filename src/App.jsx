import React, { useContext, useEffect, useState } from "react";
import Login from "./component/Auth/Login";
import EmployeeDashboard from "./component/Dashboard/EmployeeDashboard";
import AdminDashboard from "./component/Dashboard/AdminDashboard";

import { Authcontext } from "./context/Authprovider";

const App = () => {
  const [user, setUser] = useState(null);
  const[loggedinuser,setLoggedinuser]=useState(null)

  const [userdata,setUserdata]= useContext(Authcontext);

  useEffect(() => {
    if (userdata) {
      const loggeduser = localStorage.getItem("loggeduser");
      if (loggeduser) {
        const userdata=JSON.parse(loggeduser)
        setUser(loggeduser.role);
        setLoggedinuser(loggeduser.role)
      }
    }
  }, []);

  const handlelogin = (email, password) => {
    if (email == "admin@gmail.com" && password == 123) {
      setUser({ role: "admin"});
      localStorage.setItem("loggeduser", JSON.stringify({ role:"admin" }));
      console.log(user);
    } else if (userdata) {
      const employee = userdata.employees.find(
        (e) => email == e.email && e.password == password,
      );
      if (employee) {
        setUser({ role:"employees"});
        setLoggedinuser(employee)
      }
      localStorage.setItem("loggeduser", JSON.stringify({ role:"employees"}));
    } else {
      alert("invalid user");
      console.log("invalid user");
    }
  };

  return (
    <>
      {!user ? <Login handlelogin={handlelogin} /> : ""}

      {user?.role === "admin" ? (
        <AdminDashboard changeuser={setUser} />
      ) : (
        user?.role ==="employees"?<EmployeeDashboard data={loggedinuser} changeuser={setUser} />:null
      )}

    
    </>
  );
};

export default App;
