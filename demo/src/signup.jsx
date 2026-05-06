import React from "react";
import { useNavigate } from "react-router-dom";
import { Formik, useFormik } from "formik";
import axios from "axios"
import "./signup.css"

const validate=(values)=>{
    const errors = {};
    if (!values.FirstName) {
      errors.FirstName = "Required";
    }
    if (!values.phonenumber) {
      errors.phonenumber = "Phone number is required";
    } else if (!/^\d{10}$/.test(values.phonenumber)) {
      errors.phonenumber = "Invalid phone number";
    }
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
    if (!values.confirmPassword) {
      errors.confirmPassword = "Confirm password is required";
    } else if (values.confirmPassword !== values.password) {
      errors.confirmPassword = "Passwords do not match";
    }
    return errors;

    
}

export const Signup = () =>{
    const navigate = useNavigate();
    const formik = useFormik(
        {
            initialValues:{
                FirstName: "",
                phonenumber:"",
                email: "",
                password: "",
                confirmPassword: ""
            },
            validate,
            onSubmit: async (values) => {
                try {
                    console.log(values);
                    const result = await axios.post(`http://localhost:5064/Abhibus/AddingUsers?email=${values.email}&username=${values.FirstName}&phonenumber=${values.phonenumber}&password=${values.password}`);
                    console.log(result);
                    
                    if(result){
                        alert("Signup Sucessfully");
                        navigate("/login")
                    }
                    else{
                        alert(result.data)
                    }
                } catch (error) {
                    console.error("Error during signup:", error);
                    alert("An error occurred. Please try again.");
                    
                }
                
                console.log(values);
            }
        }
    )


    return(
        <div className="signupform-container">
            <div className="signupdiv"><h1 className="signuph1">signup yourself for green bus application</h1></div>
            <form className="signupform" action="FirstName" onSubmit={formik.handleSubmit}>
                <label className="firstnamelable" htmlFor="FirstName">UserName: </label>
                    <input className="firstnameinput" type="FirstName" name="FirstName" id="FirstName" value={formik.values.FirstName}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur} />
                    {
                        formik.errors.FirstName && formik.touched.FirstName ? 
                        <div>
                            {formik.errors.FirstName}
                        </div>:null
                    }
                <br />

                

                <label className="phonenumberlable"  htmlFor="phonenumber">phonenumber: </label>
                    <input className="phonenumberinput" type="text" name="phonenumber" id="phonenumber" value={formik.values.phonenumber}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur} />
                    {
                        formik.errors.phonenumber && formik.touched.phonenumber?
                        <div>
                            {formik.errors.phonenumber}
                        </div>:null
                    }

                <br />

                <label className="emaillable" htmlFor="email">email: </label>
                    <input className="emailinput" type="email" name="email" id="email" value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur} />
                    {
                        formik.errors.email && formik.touched.email?
                        <div>
                            {formik.errors.email}
                        </div>:null
                    }
                <br />

                <label className="passwordlable" htmlFor="password">password: </label>
                    <input className="passwordinput" type="password" name="password" id="password"  value={formik.values.password}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur} />
                    {
                        formik.errors.password && formik.touched.password?
                        <div>
                            {formik.errors.password}
                        </div>:null
                    }
                <br />

                <label className="confirmPasswordlable" htmlFor="confirmPassword">confirmPassword: </label>
                    <input className="confirmpasswordinput" type="password" name="confirmPassword" id="confirmPassword"  value={formik.values.confirmPassword}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur} />
                    {
                        formik.errors.confirmPassword && formik.touched.confirmPassword?
                        <div>
                            {formik.errors.confirmPassword}
                        </div>:null
                    }
                <br />

                <button type="submit" className="signup-form-button">Signup</button>

                
                
            </form>
          
        </div>
    )
}