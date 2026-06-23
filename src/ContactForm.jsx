import React, { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import "./App.css";

const ContactForm = () => {
  const form = useRef();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message:""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  var YOUR_SERVICE_ID = "service_vzxoycb";
  const YOUR_TEMPLATE_ID = "template_z3wtoji";
  const YOUR_PUBLIC_KEY = "4uGiSgWmIGW8aYObx";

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
            name: "",
            email: "",
            message:""
          });
          alert("Request successful: Stay tuned.");
        },
        (error) => {
          alert("Failed to send booking request. Please try again.");
        }
      );
  };

  return (
    <div className="coming-card">
      <form className="coming-form" ref={form} onSubmit={sendEmail}>
        <label> Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <label> Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label> Message</label>
        <textarea
          name="message"
          placeholder="Write a message...."
          value={formData.message}
          onChange={handleChange}
          rows={5}
          required
        />

        <button type="submit" onClick={sendEmail}>
          Submit
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
