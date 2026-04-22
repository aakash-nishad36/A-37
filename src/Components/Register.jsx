import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';

function Register() {



  const {register, handleSubmit, formState : {errors},watch} = useForm();

const [searchParams,setSearchParam]=useSearchParams()

useEffect(()=>{
  console.log(searchParams.get('role'));
  console.log(searchParams.get('name'));
  
  
},[])
  const onSubmit = (data) => {
    console.log(data);
  }

  const password = watch('password');

    return (
    <>
    <br />
     <button className="btn btn-primary m-2"onClick={setSearchParam({'role':'customer'})}>
      click</button>
      <form className="container border border-dark border-3 mt-5  p-5 w-50" onSubmit={handleSubmit(onSubmit)}>
        {/* first name */}
        <div class="mb-3">
          <label htmlFor="exampleInputEmail1" class="form-label">
            First name
          </label>
          <input
            type="text"
            class="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            {...register('fName', {required : 'First Name is Required',
              minLength:{
                value:2,
                message:'Minimum lenghth should be  of 2 character'
              },maxLength:{
                value:40,
                message:'MaxLength should be allowed 40 character'
              } })} 
          />
            {errors.fName && <div id="emailHelp" class="form-text text-danger">
              {errors.fName.message}
          </div>}
          
        </div>

        {/* last name */}

        <div class="mb-3">
          <label htmlFor="exampleInputEmail1" class="form-label">
            Last name
          </label>
          <input
            type="text"
            class="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            {...register('lName', {required : 'Last Name is Required',
               minLength:{
                value:2,
                message:'Minimum lenghth should be  of 2 character'
              },maxLength:{
                value:40,
                message:'MaxLength should be allowed 40 character'
              }
            })}
          />
          {errors.lName && <div id="emailHelp" class="form-text text-danger">
              {errors.lName.message}
          </div>}
        </div>

        {/* Age */}

         <div class="mb-3">
          <label htmlFor="exampleInputAge" class="form-label">
            Age
          </label>
          <input
            type="number"
            class="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            {...register('age', {required : 'Age is Required',
               minLength:{
                value:2,
                message:'Minimum lenghth should be  of 2 character'
              },maxLength:{
                value:40,
                message:'MaxLength should be allowed 40 character'
              }
            })}
          />
          {errors.age && <div id="ageHelp" class="form-text text-danger">
              {errors.age.message}
          </div>}
        </div>

        {/* Email */}

        <div class="mb-3">
          <label htmlFor="exampleInputEmail1" class="form-label">
            email
          </label>
          <input
            type="text"
            class="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            {...register('email', {required : 'Email is Required',
              pattern:{
                value:/^((?!\.)[\w\-_.]*[^.])(@\w+)(\.\w+(\.\w+)?[^.\W])$/,
                message:'InValid Email Message'
              },
               minLength:{
                value:2,
                message:'Minimum lenghth should be  of 2 character'
              },maxLength:{
                value:40,
                message:'MaxLength should be allowed 40 character'
              }
            })}
          />
          {errors.email && <div id="emailHelp" class="form-text text-danger">
              {errors.email.message}
          </div>}
        </div>

        {/* password */}

        <div class="mb-3">
          <label htmlFor="exampleInputEmail1" class="form-label">
            password
          </label>
          <input
            type="text"
            class="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            {...register('password', {required : 'Password is Required',
              pattern:{
                value:/^((?=\S*?[A-Z])(?=\S*?[a-z])(?=\S*?[0-9]).{6,})\S$/,
                message:'password has a minimum of 6 characters, at least 1 uppercase letter, 1 lowercase letter, and 1 number with no spaces.'
              },
               minLength:{
                value:2,
                message:'Minimum lenghth should be  of 2 character'
              },maxLength:{
                value:40,
                message:'MaxLength should be allowed 40 character'
              }
            })}
          />
          {errors.password && <div id="emailHelp" class="form-text text-danger">
              {errors.password.message}
          </div>}
        </div>

        {/* confirm Password */}

        <div class="mb-3">
          <label htmlFor="exampleInputEmail1" class="form-label">
            Confirm password
          </label>
          <input
            type="text"
            class="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            {...register('cpassword', {required : 'Confirm Password is Required',
              validate:(value)=>value===password || 'Password and confirmed password is not same ',
               minLength:{
                value:2,
                message:'Minimum lenghth should be  of 2 character'
              },maxLength:{
                value:40,
                message:'MaxLength should be allowed 40 character'
              }
            })}
          />
          {errors.cpassword && <div id="emailHelp" class="form-text text-danger">
              {errors.cpassword.message}
          </div>}
        </div>

        <button type="submit" class="btn btn-primary">
          Submit
        </button>
      </form><br />
    </>
  );
}

export default Register;
