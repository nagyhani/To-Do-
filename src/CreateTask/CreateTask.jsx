import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import React, { useContext } from 'react'
import { useForm } from 'react-hook-form'
import * as Zod from "zod"
import AuthContext from '../Context/AuthContext'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router'
export default function CreateTask() {

  let {token} = useContext(AuthContext)
const navigate = useNavigate()
  const schema = Zod.object({
    Title : Zod.string().nonempty('Title is required ').min(3," min Char is 3").max(20 , "max Char is 20"),
    Description :Zod.string().nonempty("Description is required").min(10," min Char is 10").max(30, "max Char is 30"),
  })


  let {register , handleSubmit , formState :{ errors}} = useForm({
    resolver : zodResolver(schema) ,mode : "onChange"
  })


  async function handelAddTask(val){
   let {data} = await axios.post('https://todoapp.cleverapps.io/api/v1/task/add-task' , val ,{
    headers : {Authorization : `Bearer ${token}`}
  })

  console.log(data);

  if(data.message == "Ok"){
    toast.success('Task Added Successfully')

    navigate('/Tasks')

   
  }
  
  }
  return (
   <>
   <div className= "bg-white p-7 w-5/6 mx-auto rounded-2xl mt-16 shadow-2xl" >
    
    <div className='text-center'> 
        <h3 className='text-4xl font-bold'> Create Task</h3>
    <p>Add new task and view your progress</p>

    </div>
<form onSubmit={handleSubmit(handelAddTask)} className=" mt-2.5 w-full">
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
 
  <button type="submit" className=" text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 w-full">Add Task</button>
</form>


   </div>
   </>
  )
}
