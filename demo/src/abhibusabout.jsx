import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      <h1 className="about-title">About Us</h1>
      <div className="about-content">
        <p className='Abhipara'>
          Welcome to our travel platform, where we make it easy for you to book
          bus, train, and hotel travels. Our mission is to provide a seamless and
          enjoyable booking experience for our customers.
        </p>
        <h2 className="about-section-title">Bus Travels</h2>
        <p className='buspara'>
          Our bus services cover a wide range of routes, connecting major cities
          and towns. We offer comfortable seating, air-conditioned coaches, and
          reliable schedules to ensure a pleasant journey for our passengers.
        </p>
        <h2 className="about-section-title">Train Travels</h2>
        <p className='trainpara'>
          Explore the country by train and experience the scenic routes and
          cultural diversity. Our train travel options cater to various budgets
          and preferences, making your journey memorable and affordable.
        </p>
        <h2 className="about-section-title">Hotel Travels</h2>
        <p className='hotelspara'>
          Whether you're traveling for business or pleasure, we have a wide range
          of hotels to suit your needs. From budget-friendly options to luxury
          accommodations, our hotel partners ensure a comfortable and relaxing
          stay for our customers.
        </p>
      </div>
    </div>
  );
};

export default About;