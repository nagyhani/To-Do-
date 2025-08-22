import React, { useContext, useEffect, useState } from 'react'
import AuthContext from '../Context/AuthContext';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { initFlowbite } from 'flowbite'
import { useForm } from 'react-hook-form';
import * as Zod from "zod"
import { zodResolver } from '@hookform/resolvers/zod';
import { id } from 'zod/v4/locales';
import toast from 'react-hot-toast';

export default function Tasks() {

    const [selectedId, setSelectedId] = useState(null)

    const schema = Zod.object({
        Title : Zod.string().nonempty('Title is required ').min(3," min Char is 3").max(20 , "max Char is 20"),
        Description :Zod.string().nonempty("Description is required").min(10," min Char is 10").max(30, "max Char is 30"),
      })
    
    
      let {register , handleSubmit , formState :{ errors},reset} = useForm({
        resolver : zodResolver(schema) ,mode : "onChange"
      })

    useEffect(()=>{
         initFlowbite();
    },[])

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

 
  

function handelDelete(ID){

    axios.delete(`https://todoapp.cleverapps.io/api/v1/task/delete-task/${ID}` , {
        headers: {
            Authorization : `Bearer ${token}`
        }
    }).then(()=>{
        console.log("Done");
       window.location.reload()
        
    })

    

}

function handelFinlize(Id){

    axios.patch(`https://todoapp.cleverapps.io/api/v1/task/finalize-task/${Id}` ,{} , {
        headers: {Authorization :`Bearer ${token}` }
    }).then(()=>{
       
        window.location.reload()
        
    })

}


async function handelUpdate(val , Id){

    let {data} = await axios.put(`https://todoapp.cleverapps.io/api/v1/task/update-task/${Id}` , val ,{
        headers : {Authorization : `Bearer ${token}` }
    })

    console.log(data);
    console.log(val);
    
    if(data.message == 'Ok'){
        toast.success('Task Updated')

        setTimeout(()=>{

            
         window.location.reload()

        },1000)
    }
    
}

  
  
  return (
     <>
     {isLoading ? <div className='min-h-screen flex justify-center items-center'>
        <span className="loader"></span>
     </div> :  <div className='min-h-screen flex justify-center items-center mt-20'>

        <div className="relative overflow-x-auto shadow-md sm:rounded-lg  w-full md:w-4/5 mx-auto p-7 ">
    <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
                <th scope="col" className="px-6 py-3">
                   ID
                </th>
                <th scope="col" className="px-6 py-3">
                    Name
                </th>
                <th scope="col" className="px-6 py-3">
                    Description
                </th>
              
                <th scope="col" className="px-6 py-3">
                    Action
                </th>
            </tr>
        </thead>
        <tbody>

            {data?.Data.map((taskaia)=>{
              let  {Description , Title , id , Done} = taskaia

              return  <tr key={id} className= {`   border-b dark:border-gray-700 border-gray-200 ${Done ? "bg-green-300" :"odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800"}`} >
                <th scope="row" className= {`px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white ${Done ? "line-through" : ""}`} >
                   {id}
                </th>
                <td className= {`px-6 py-4 ${Done ? "line-through" : ""}`}>
                   {Title}
                </td>
                <td className={`px-6 py-4 ${Done ? "line-through" : ""}`}>
                   {Description}
                </td>
                <td className={` md:flex ${Done ? "line-through" : ""}`}>
                    
                  <button 
  data-modal-target="authentication-modal"
  data-modal-toggle="authentication-modal"
  type="button"
  onClick={() => setSelectedId(id)}  // store current task id
  className="mt-2 cursor-pointer focus:outline-none text-white bg-yellow-400 hover:bg-yellow-500 focus:ring-4 focus:ring-yellow-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:focus:ring-yellow-900"
>
  Edit
</button>
                    <button type="button" className=" mt-2 cursor-pointer focus:outline-none text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900" onClick={()=>{
                        handelDelete(id)

                    }}>Delete</button>
                   <button onClick={()=>{
                    handelFinlize(id)
                   }} type="button" className=" mt-2 cursor-pointer focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800">{Done ? "Unfinished" : "Finish"}</button>

                   
        </td>
            </tr>
            })}
           
        
      


        </tbody>
    </table>
</div>

     </div>
}
    

 <div id="authentication-modal" tabindex="-1" aria-hidden="true" className="hidden overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full">
    <div className="relative p-4 w-full max-w-md max-h-full">
     
        <div className="relative bg-white rounded-lg shadow-sm dark:bg-gray-700">
          
            <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600 border-gray-200">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  Update Task
                </h3>
                <button type="button" className="end-2.5 text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white" data-modal-hide="authentication-modal">
                    <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
                    </svg>
                    <span className="sr-only">Close modal</span>
                </button>
            </div>
           
            <div className="p-4 md:p-5">
                     <form
                onSubmit={handleSubmit((val) => handelUpdate(val, selectedId))}
                className="space-y-4"
              >
                   <div className="mb-5">
    <label htmlFor="email" className="block  mb-2 text-sm font-medium text-gray-900   ">Task Name:</label>
    <input {...register('Title')} type="text" id="email" className=" bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-blue-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder='Task Name.....' />
     {errors.Title && <p className="text-red-600">{errors.Title.message }</p>}
  </div>
                    <div className="mb-5">
    <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 ">Task Description</label>
    <textarea {...register('Description')} id="message" rows="4" className="block p-2.5 w-full text-sm text-gray-900 bg-gray-50 rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Task Description..."></textarea>
     {errors.Description && <p className="text-red-600">{errors.Description.message }</p>}
  </div>
               
                    <button type="submit" className="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Update Task</button>
                   
                </form>
            </div>
        </div>
    </div>
</div>

        
     </>
  )
}
