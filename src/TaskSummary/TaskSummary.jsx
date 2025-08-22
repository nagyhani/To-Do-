import React, { useContext } from 'react'
import AuthContext from '../Context/AuthContext';
import axios from 'axios';
import { useQuery } from '@tanstack/react-query';

export default function TaskSummary() {


  
   let { token } = useContext(AuthContext);

async function handelTasks() {
  const res = await axios.get("https://todoapp.cleverapps.io/api/v1/task/get-all", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data; // return only the tasks data
}

  let { data, isLoading, error } = useQuery({
    queryKey: ["tasks"],
    queryFn: handelTasks,
  });

 function getAllCompletedTasks(){
  let result = 0
  data?.Data.forEach((task)=>{
   if(task.Done){
    result++
   }
    
  })
  return result;
 }
  return (
    <>
    <div className='w-5/6 mx-auto mt-8'>
    <div className='flex items-center'>
        <div className='h-0.5 bg-gray-400 w-full dark:bg-gray-700 '></div>
        <h2 className='uppercase text-3xl mx-7'>Summary</h2>
         <div className='h-0.5 bg-gray-400 w-full dark:bg-gray-700'></div>
    </div>

<div className='md:flex md:gap-5 md:mt-9 py-4  '>

  <div className='w-full mb-3'>
        <div className=' rounded-lg bg-white shadow p-1.5 lg:p-4 flex dark:bg-gray-700 '>

          <div className='flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500 to-green-500'>

              <i className="fa-solid fa-list-check  py-2 w-8 h-8  rounded-md bg-gradient-to-r from-blue-500 to-green-500 text-white "></i>

          </div>

          <div className='ms-3'>
            <h4 className='text-black text-xl dark:text-white'>{data?.Data.length}</h4>
            <p className='text-gray-400'>Total Tasks </p>
          </div>
      
            
        </div>
    </div>

       <div className='w-full mb-3'>
        <div className=' rounded-lg bg-white shadow p-1.5 lg:p-4 flex dark:bg-gray-700'>

          <div className='flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500 to-green-500'>

              <i className="fa-regular fa-square-check  py-2 w-8 h-8  rounded-md bg-gradient-to-r from-blue-500 to-green-500 text-white "></i>

          </div>

          <div className='ms-3'>
            <h4 className='text-black text-xl dark:text-white'>{getAllCompletedTasks()}</h4>
            <p className='text-gray-400'>Compeleted Tasks</p>
          </div>
      
            
        </div>
    </div>

   <div className='w-full'>
        <div className=' rounded-lg bg-white shadow p-1.5  lg:p-4 flex dark:bg-gray-700 '>

          <div className='flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500 to-green-500'>
            <i class="fa-solid fa-arrow-trend-up  py-2 w-8 h-8  rounded-md bg-gradient-to-r from-blue-500 to-green-500 text-white "></i>

            

          </div>

          <div className='ms-3'>
            <h4 className='text-black text-xl dark:text-white'>{((getAllCompletedTasks() / data?.Data.length) * 100).toFixed(0)}%</h4>
            <p className='text-gray-400'>Progress</p>
          </div>
      
            
        </div>

    </div>

   


</div>
<div class="mb-1 text-lg font-medium dark:text-white">Progress</div>
     <div className=" bg-gray-200 rounded-full dark:bg-gray-700 my-8 w-full text-start">
  <div
    className="bg-blue-600 text-xs font-medium text-blue-100 text-center p-0.5 leading-none rounded-full me-auto w-full"
    style={{
      width: `${((getAllCompletedTasks() / data?.Data.length) * 100).toFixed(0)}%`
    }}
  >
    {((getAllCompletedTasks() / data?.Data.length) * 100).toFixed(0)}%
  </div>
</div>

    
    </div>
    </>
  )
}
