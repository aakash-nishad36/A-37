import React from 'react'
import {useForm}from 'react-hook-form'
import { useNavigate } from 'react-router-dom';


function Login() {

  const navigate= useNavigate()

  const {register,handleSubmit,formState:{errors}}=useForm();
  const submitHandler=(data)=>{
    console.log(data);
    // Login(data)
    let role='user'
    if(role==='ADMIN')
      navigate("/Controlled-form");
    else
      navigate('/Register')

  }
  return (
    <div>

        <form action="" onSubmit={handleSubmit(submitHandler)}>
         <label htmlFor="">email</label>
         <input type="text"{...register('email',{required:'email is required'})} />
         {errors.email && <small className='text-danger'>{errors.email.message}</small>}
         <br />

         <label htmlFor="">password</label>
         <input type="text" {...register('password',{required:'email is required'})}/>
         {errors.password && <small className='text-danger'>{errors.password.message}</small>}

         <br />

         <input type="submit" />

        </form>


    </div>
  )
}

export default Login