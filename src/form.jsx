import React, { useState, useRef } from "react";
import emailjs from '@emailjs/browser';
import "./App.css";

const App = () => {
  const form = useRef();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  var YOUR_SERVICE_ID = 'service_vzxoycb';
  const YOUR_TEMPLATE_ID = 'template_z3wtoji';
  const YOUR_PUBLIC_KEY = '4uGiSgWmIGW8aYObx';


  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(YOUR_SERVICE_ID, YOUR_TEMPLATE_ID, form.current, {
        publicKey: YOUR_PUBLIC_KEY,
      })
      .then(
        () => {
          // alert('Your booking request has been sent successfully!');
          // trackClickEvent('Button', 'Click', 'Appointment booked');
         
          setFormData({
            name: '',
            email: '',
          });
          alert('Request successful: Stay tuned.');
        },
        (error) => {
          alert('Failed to send booking request. Please try again.');
        },
      );


  };




  return (
    <div className="coming-container">
      <div className="coming-card">

        <h1 className="coming-title">Almost There</h1>

        <p className="coming-text">
          For twenty seven years we have served the world's most reputable
          financial data companies. We've been working hard on doing much more
          for current and new clients.
        </p>

        <p className="coming-text-small">
        Join the update list and switch over to our new site immediately it’s ready
        </p>

        <form className="coming-form" ref={form} onSubmit={sendEmail}>
          <input
            type="text"
            name="name"
            placeholder="First Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <button type="submit"  onClick={sendEmail}>Get Updates</button>
        </form>

      </div>
    </div>
  );
};

export default App;
