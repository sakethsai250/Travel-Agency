import React from "react";
import {useFormik}  from  "formik"
import {useNavigate} from 'react-router-dom'
import './initialPage.css'

export const InitialPage = () =>{
    const navigate = useNavigate();

    return(
        <>

        <div className="headerForGreet">
            <img className="imagelandingpage" src="https://img.freepik.com/premium-vector/minimal-abstract-logo-bus-icon-school-bus-vector-silhouette-isolated-design-green-bus_653669-2865.jpg" alt="" />
            <h1 className="greet">Welcome to Green Bus</h1>
            <p className="tagline">Your eco-friendly travel solution</p>
            <p className="discription">Green Bus is committed to providing eco-friendly transportation solutions through our fleet of electric buses. Our zero-emission vehicles ensure a cleaner environment while offering a comfortable and efficient travel experience. Join us in promoting sustainable travel and reducing your carbon footprint with every journey.</p>
        </div>

        
        <div className="button-container">
            <button onClick={()=>navigate('/login')}>Book your journey by Bus/Train</button>
        </div>
       


        </>
    )
}