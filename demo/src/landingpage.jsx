import React from "react";
import './landingpage.css'
import {useFormik}  from  "formik"
import {useNavigate} from 'react-router-dom'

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

export const Landingpage = () =>{
    const navigate = useNavigate();

    // const formik = useFormik (
    //     {
    //         initialValues: {
    //             FromStation : "",
    //             ToStation : "",
    //             Date : ""
    //         },
    //         onSubmit : (values) =>{
    //             console.log(values)
                
    //         }
    //     }
    // )


    return(
        <>
        <div className="header">
    <div className="buttons-container"> 
        <div className="nav-item buslandingpagediv">
            <button className="nav-button" onClick={() => navigate('/Buslandingpage')}>Book a Green Bus</button>
        </div>
        <div className="nav-item Trainlandingpagediv">
            <button className="nav-button" onClick={() => navigate('/trainlandingpage')}>Book a Green Train</button>
        </div>
        <div className="nav-item cablandingpagediv">
            <button className="nav-button" onClick={()=>navigate("/cablandingpage")}>Book a Green Cab</button>
        </div>
        
        <div className="nav-item searchHotelsdiv">
            <button className="nav-button" onClick={() => navigate('/Hotels')}>Search Hotels</button>
        </div>
        <div className="nav-item flightlandingpagediv">
            <button className="nav-button" onClick={() => navigate('/abhibusabout')}>About</button>
        </div>
        <div className="nav-item Loginclassdiv"> 
            <button className="nav-button" onClick={() => navigate('/login')}>Logout</button>
        </div>
    </div>
</div>


        <br />

        <div className="bookingContainerLanding">

        <div className="busticketbookingdiv">
            <h1 className="bush1">Book Your Green Bus Ticket</h1>
            <img className="busimglanding" src="https://img.freepik.com/premium-vector/minimal-abstract-logo-bus-icon-school-bus-vector-silhouette-isolated-design-green-bus_653669-2865.jpg" alt="" />
            <button onClick={()=>navigate("/Buslandingpage")} className="busbookbutton">Book a Green Bus</button>
        </div>

        <div className="cabticketbookingdiv"> 
            <h1 className="cabh1">Book Your Cab Ticket</h1>
            <img className="cabh1" src="https://c8.alamy.com/comp/E2FE7B/united-states-oregon-portland-green-cab-taxi-company-E2FE7B.jpg" alt="" />
            <button onClick={()=>navigate("/cablandingpage")} className="cabbookbutton">Book a Green Cab</button>
        </div>

        <div className="trainticketbookingdiv"> 
            <h1 className="trainh1">Book Your Train Ticket</h1>
            <img className="trainh1" src="https://tse3.mm.bing.net/th/id/OIP.Gks5PRi69ipQ_HXkbKWJsQHaE8?rs=1&pid=ImgDetMain" alt="" />
            <button onClick={()=>navigate("/trainlandingpage")} className="trainbookbutton">Book a Green Train</button>
        </div>

        

        </div>


        {/* <div className="booking">
            <h1>Book your journey today!</h1>
            <form onSubmit={formik.handleSubmit}>
                <label htmlFor="FromStation"><b>Source:</b>
                <input type="text" id="FromStation" name="FromStation"
                value={formik.values.FromStation} />
                {
                    formik.errors.FromStation && formik.touched.FromStation?
                    <div>
                        {formik.errors.FromStation}
                    </div>:null
                }
               </label>
               <br />

               <label htmlFor="ToStation"><b>Destination:</b>
                <input type="text" id="To Station" name="ToStation"
                value={formik.values.ToStation} />
                {
                    formik.errors.ToStation && formik.touched.ToStation?
                    <div>
                        {formik.errors.ToStation}
                    </div>:null
                }
               </label> <br />
               

               <label htmlFor="Date"><b>Date of Booking:</b>
                <input type="date" id="Date" name="Date"
                value={formik.values.Date} />
                {
                    formik.errors.Date && formik.touched.Date?
                    <div>
                        {formik.errors.Date}
                    </div>:null
                }
               </label> <br />

               <button type="submit">Search Journey</button>

            </form> 
            
            

        </div>*/}
        </>
    )
}