import React, { useContext } from "react";
import LoginImage from "../Components/LoginImage";
import { Link, useNavigate } from 'react-router';
import { useForm } from 'react-hook-form';
import toast from "react-hot-toast";
import axios from "axios";
import * as Zod from "zod"
import { zodResolver } from "@hookform/resolvers/zod/src/zod.js";
import AuthContext from "../Context/AuthContext";


const schema = Zod.object({
  email: Zod.string().nonempty('Email is requierd !').regex(/^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/),
  password: Zod.string().nonempty('Password is requierd !').regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,10}$/ , 'Minimum eight and maximum 10 characters, at least one uppercase letter, one lowercase letter, one number and one special character'),

})

export default function Login() {

  let {setToken} = useContext(AuthContext)


  let navigate = useNavigate()

  let {register , handleSubmit , formState : {errors}} = useForm({
    resolver: zodResolver(schema)
  })
async function handelLogin(val) {
  try {
  
    let { data } = await axios.post("https://todoapp.cleverapps.io/api/v1/auth/login",val);


   
    if (data.message === "Ok") {
      toast.success("Logged Successfully");

      localStorage.setItem("token", data.token);

      setToken(data.token)

      setTimeout(() => {
        navigate("/home"); 
      }, 1000);
    }
  } catch (err) {
  
    toast.error(err.response?.data?.Data);
  }
}
  return (


    <>

<section className="container p-4 min-h-screen">

   <div className="w-full grid grid-cols-2 container">

<LoginImage/>

<form onSubmit={handleSubmit(handelLogin)} className="max-w-md mx-auto mt-14 lg:mt-48 md:mt-36 my-auto">

  <div className="relative z-0 w-full mb-5 group grid md:grid-cols-1 md:gap-6">
      <input {...register('email')} type="text" id="floating_email" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-black dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer" placeholder=""  />
      <label htmlFor="floating_email" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Email address</label>
      {errors.email && <p className="text-red-600">{errors.email.message }</p>}
  </div>
  
  <div className="relative z-0 w-full mb-5 group grid md:grid-cols-2 md:gap-6">
      <input {...register('password')} type="password"  id="floating_password" className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-black dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"  />
      <label htmlFor="floating_password" className="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">Password</label>
  </div>
  {errors.password && <p className="text-red-600">{errors.password.message }</p>}
  


  <button type="submit" className= "mt-2.5 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm  sm:w-auto p-2.5 lg:w-full text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Login</button>
  <div className="mt-2"> <Link to= "/" className="underline cursor-pointer text-blue-700 hover:text-blue-800">Create new account </Link></div>
</form>




    

     





    



    </div>


</section>
   
 
    
    </>
   
    
  );
}