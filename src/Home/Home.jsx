import React from 'react'
import CreateTask from '../CreateTask/CreateTask'
import TaskSummary from '../TaskSummary/TaskSummary'

export default function Home() {
  return (
   <>
   <div className='min-h-screen flex flex-col justify-center items-center'>
      <CreateTask/>
   <TaskSummary/>
   </div>
 
   </>
  )
}
