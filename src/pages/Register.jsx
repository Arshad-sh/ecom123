import { useForm } from "react-hook-form";

function Register(){

    const {register, handleSubmit, formState:{errors}} = useForm();

    const onSubmitHandler = (data)=>{
        console.log(data);
    }

    return(
        <>
        <form onSubmit={handleSubmit(onSubmitHandler)}>

        {/* Username */}
        <input 
        type="text"
        {...register("username",{
            required:"Username is required",
            minLength:{
                value:3,
                message:"Minimum 3 characters required"
            },
            maxLength:{
                value:10,
                message:"Maximum 10 characters allowed"
            }
        })}
        />
        {errors.username && <span>{errors.username.message}</span>}
        <br/><br/>

        {/* Email */}
        <input 
        type="email"
        {...register("email",{
            required:"Email is required",
            pattern:{
                value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message:"Enter valid email"
            }
        })}
        />
        {errors.email && <span>{errors.email.message}</span>}
        <br/><br/>

        {/* Password */}
        <input 
        type="password"
        {...register("password",{
            required:"Password required",
            minLength:{
                value:6,
                message:"Password must be at least 6 characters"
            }
        })}
        />
        {errors.password && <span>{errors.password.message}</span>}
        <br/><br/>

        {/* Phone */}
        <input 
        type="tel"
        {...register("phone",{
            required:"Phone number required",
            pattern:{
                value:/^[0-9]{10}$/,
                message:"Enter valid 10 digit number"
            }
        })}
        />
        {errors.phone && <span>{errors.phone.message}</span>}
        <br/><br/>

        {/* Age */}
        <input 
        type="number"
        {...register("age",{
            required:"Age required",
            min:{
                value:18,
                message:"Age should be minimum 18"
            },
            max:{
                value:65,
                message:"Age should be maximum 65"
            }
        })}
        />
        {errors.age && <span>{errors.age.message}</span>}
        <br/><br/>

        {/* Address */}
        <textarea 
        rows={5} 
        cols={10}
        {...register("address",{
            required:"Address required",
            minLength:{
                value:10,
                message:"Address must be at least 10 characters"
            }
        })}
        />
        {errors.address && <span>{errors.address.message}</span>}
        <br/><br/>

        {/* Country */}
        <select {...register("country",{required:"Select country"})}>
            <option value="">Select Country</option>
            <option value="UK">UK</option>
            <option value="USA">USA</option>
            <option value="JAPAN">JAPAN</option>
            <option value="INDIA">INDIA</option>
        </select>
        {errors.country && <span>{errors.country.message}</span>}
        <br/><br/>

        {/* Checkbox */}
        <input 
        type="checkbox"
        {...register("subscription",{required:"Please subscribe"})}
        />
        {errors.subscription && <span>{errors.subscription.message}</span>}
        <br/><br/>

        <button type="submit">SUBMIT</button>

        </form>
        </>
    )
}

export default Register;