import React from "react";
import Header from "../other/Header";
import Adminpanel from "../other/Adminpanel";
import Alltask from "../other/Alltask";

const AdminDashboard = (props) => {
  return (
    <div>
      <div className="bg-[#1c1c1c]">
        <Header  changeuser={props.changeuser}data={props.data}/>
      </div>
      <Adminpanel data={props.data}/>
      <Alltask data={props.data}/>

    
    </div>
  );
};

export default AdminDashboard;
