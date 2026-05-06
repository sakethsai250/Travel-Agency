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

export const CabLandingpage = () =>{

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
            <h1 className="classh1">Cab tickets booking</h1><br/><br/>
            <form onSubmit={formik.handleSubmit}>
                <label className="classlablesource" htmlFor="FromStation">From Station:
                <input type="text" id="FromStation" name="FromStation" className="classsourceinput"
                value={formik.values.FromStation} />
                {
                    formik.errors.FromStation?
                    <div>
                        {formik.errors.FromStation}
                    </div>:null
                }
               </label>

               <label className="classdestlable" htmlFor="ToStation">ToStation:
                <input className="classdestinput" type="text" id="ToStation" name="ToStation"
                value={formik.values.ToStation} />
                {
                    formik.errors.ToStation && formik.touched.ToStation?
                    <div>
                        {formik.errors.ToStation}
                    </div>:null
                }
               </label> 
               

               <label className="classdatelable" htmlFor="Date">Date Of Booking:
                <input className="classdateinput" type="date" id="Date" name="Date"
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