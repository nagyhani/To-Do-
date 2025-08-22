import React from "react";
import LoginImage from "../Components/LoginImage";
import { data, Link, useNavigate } from "react-router";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import * as Zod from "zod"
import { zodResolver } from '@hookform/resolvers/zod';


const schema = Zod.object({
  name: Zod.string().nonempty('Name is requierd !').min(3,"Min Character is 3").max(10,'max Characters is 10'),
  email: Zod.string().nonempty('Email is requierd !').regex(/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/),
  password: Zod.string().nonempty('Password is requierd !').regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,10}$/ , 'Minimum eight and maximum 10 characters, at least one uppercase letter, one lowercase letter, one number and one special character')

})

export default function SignUp() {

  let navigate = useNavigate()

  let {register , handleSubmit , formState : {errors}} = useForm({
    resolver : zodResolver(schema),mode : "onChange"
  })
async function handelRegister(val) {
  try {
  
    let { data } = await axios.post(
      "https://todoapp.cleverapps.io/api/v1/auth/register",
      val
    );

   console.log(val);
   
    if (data.message === "Created") {
      toast.success("Registered Successfully");

      localStorage.setItem("token", data.token);

      setTimeout(() => {
        navigate("/login"); 
      }, 1000);
    }
  } catch (err) {
  
    toast.error(err.response?.data?.Data );
  }
}

  return (


    <>

<section className="container p-4 min-h-screen">

   <div className="w-full grid grid-cols-2 container">

<LoginImage/>
     

<form onSubmit={handleSubmit(handelRegister)} className=" mt-14 max-w-md mx-auto md:mt-28 lg:mt-48 ">
  <div className="relative z-0 w-full mb-5 group grid md:grid-cols-1 md:gap-6">
      <input {...register('name')} type="text"   className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-black dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" />
      {errors.name && <p className="text-red-600">{errors.name.message }</p>}
      <label htmlFor="floating_email" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Name</label>
  </div>
  <div className="relative z-0 w-full mb-5 group grid md:grid-cols-1 md:gap-6">
      <input {...register('email')} type="text"   className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-black dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" />
       {errors.email && <p className="text-red-600">{errors.email.message }</p>}
      <label htmlFor="floating_email" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Email address</label>
  </div>
  <div className="relative z-0 w-full mb-5 group grid md:grid-cols-2 md:gap-6">
      <input {...register('password')} type="password"  className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-black dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"  />
      
      <label htmlFor="floating_password" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Password</label>
      
  </div>
  {errors.password && <p className="text-red-600">{errors.password.message }</p>}
  


  <button type="submit" className=" mt-2.5 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  sm:w-auto p-2.5 lg:w-full text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Register</button>

  <div className="mt-2 "> <Link to= "Login" className="underline cursor-pointer text-blue-700 hover:text-blue-800">Already have an account? </Link></div>
</form>



    </div>


</section>
   
 
    
    </>
   
    
  );
}