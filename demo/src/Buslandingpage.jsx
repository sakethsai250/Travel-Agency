import React from "react";
import "./landingpage.css"
import {useFormik}  from  "formik"
import "./Shedulling.css"

const validate = (values) =>{
    const errors = {}
    if(!values.FromStation){
        errors.FromStation = "Required"
    }
    if(!values.ToStation){
        errors.ToStation = "Required"
    }
    if(!values.Date){
        errors.Date = "Required"
    }

}

export const BusLandingpage = () =>{

    const formik = useFormik (
        {
            initialValues: {
                FromStation : "",
                ToStation : "",
                Date : ""
            },
            onSubmit : (values) =>{
                console.log(values)
            }
        }
    )


    return(
        <>
        


        <div className="booking">
            <h1 className="classh1">Bus tickets booking</h1><br/><br/>
            <form onSubmit={formik.handleSubmit}>
                <label className="classlablesource" htmlFor="FromStation">From Station:
                <input type="text" id="FromStation" name="FromStation" className="classsourceinput" onChange={formik.handleChange} onBlur={formik.handleBlur}
                value={formik.values.FromStation} />
                {
                    formik.errors.FromStation && formik.touched.FromStation?
                    <div>
                        {formik.errors.FromStation}
                    </div>:null
                }
               </label>

               <label className="classdestlable" htmlFor="ToStation">ToStation:
                <input className="classdestinput" type="text" id="ToStation" name="ToStation" onChange={formik.handleChange} onBlur={formik.handleBlur}
                value={formik.values.ToStation} />
                {
                    formik.errors.ToStation && formik.touched.ToStation?
                    <div>
                        {formik.errors.ToStation}
                    </div>:null
                }
               </label> 
               

               <label className="classdatelable" htmlFor="Date">Date Of Booking:
                <input className="classdateinput" type="date" id="Date" name="Date" onChange={formik.handleChange} onBlur={formik.handleBlur}
                value={formik.values.Date} />
                {
                    formik.errors.Date && formik.touched.Date?
                    <div>
                        {formik.errors.Date}
                    </div>:null
                }
               </label>

               <button className="classbutton1" type="submit">Search Journey</button>

            </form>
            
            

        </div>
        </>
    )
}