import react from "react"
import {Link,useNavigate} from 'react-router-dom'
import {useFormik} from "formik"
import './login.css'
import axios from "axios"


const validate = (values) =>{
    const errors = {}
    if (!values.email) {
        errors.email = "Email is required";
      } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
        errors.email = "Invalid email address";
      }
      if (!values.password) {
        errors.password = "Password is required";
      } else if (values.password.length < 8) {
        errors.password = "Password must be at least 8 characters long";
      }
    // if(values.password !== values.confirmPassword){
    //     errors.confirmPassword="Passwords must match!"
    // } 
    return errors

}

export const Login=()=>{
     const navigate = useNavigate();
    const formik = useFormik(
        {
            initialValues : {
                email : "",
                password : ""
            },
            validate,
            onSubmit : async (values) => {
                console.log("Submitted", values);

                try {
                    var result = await axios.get(`http://localhost:5064/Abhibus/GettingusersforLogin?email=${values.email}&password=${values.password}`)
                    console.log(result.data)
                    if(result.data!=false){
                        alert("Login Sucessfull")
                        navigate('/Landingpage')
                    }
                else{
                    alert("Invalid Email or Password")
                }
                    
                } 
                catch (error) {
                    console.error("Error during Login:", error);
                    alert("An error occurred. Please try again."); 
                }
                
               // alert(`Email: ${values.email}, Password: ${values.password}`);
            }
        }

        
    )
    

    return(
        <>

<div className="logindiv">
        <h1 className="loginH1">Green Bus Login </h1>
        <form className="loginform" action="email" onSubmit={formik.handleSubmit}>


            <label htmlFor="email">Email Address: </label>
            <input type="text" className="loginid" id="email" name="email"  {...formik.getFieldProps('email')} />
            <p>{formik.touched.email && formik.errors.email ? formik.errors.email : ''}</p>
            
            <br/>

            <label htmlFor="password">Password: </label>
            <input className="loginpassword" type="password" id="password" name="password"   {...formik.getFieldProps('password')} />
            <p>{formik.touched.password && formik.errors.password ? formik.errors.password : ''}</p>

            <br />

            <button className="loginlogin" type="submit" >Login</button>{' '}
            <button className="loginsignup" type="submit" onClick={()=>navigate('/Signup')}>Signup</button>

        </form>
        </div>

        
        </>
    )

}
