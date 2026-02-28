import React from 'react'
import Header from '../other/Header'
import TaskNumberList from '../other/TaskNumberList'
import Tasklist from '../../TaskList/Tasklist'

const EmployeeDashboard = (props) => {

  return (
    <div  className='p-2 bg-[#1c1c1c] h-screen'>
  <Header changeuser={props.changeuser} data={props.data}/>
  <TaskNumberList data={props.data}/>
  <Tasklist data={props.data}/>

    </div>
  )
}

export default EmployeeDashboard