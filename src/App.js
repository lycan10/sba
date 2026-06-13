import React, { useState, useRef } from "react";
import emailjs from '@emailjs/browser';
import "./App.css";
import Button from "./components/button/Button";
import AboutCard from "./components/cards/AboutCard";
import ProductCard from "./components/cards/ProductCard";
import Principles from "./components/principle/Principles";

import header from "./assets/sba-header.png"

import about1 from "./assets/about-1.png"
import about2 from "./assets/about-2.png"
import about3 from "./assets/about-3.png"

import check from "./assets/sba-checkmark.png"

import product1 from "./assets/sba-product1.png"
import product2 from "./assets/sba-product2.png"
import product3 from "./assets/sba-product3.png"

import principle1 from "./assets/principle1.png"
import principle2 from "./assets/principle2.png"
import principle3 from "./assets/principle3.png"
import principle4 from "./assets/principle4.png"
import principle5 from "./assets/principle5.png"
import principle6 from "./assets/principle6.png"
import principle7 from "./assets/principle7.png"
import Button2 from "./components/button/Button2";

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
      <div className="Home-container">
        {/* navbar */}
    <div className="navbar-container">
        <div className="navbar-logo">
<p>SBA</p>
        </div>
        <div className="navbar-menu">
          <p>Products</p>
          <p>Why SBA</p>
          <p>Client Area</p>
          <p>Contacts</p>
        </div>



      </div>
      {/* header */}
      <section className="header-container">
        <div className="header-left">

<h1>African & Frontier Market Data</h1>
<h3>Institutional-Grade Financial Intelligence</h3> 
<p>We remove the integration burden from global data clients by delivering African and frontier market data in clean, documented, auditable and machine-readable formats.</p>
<div className="header-button-container">
  <Button title="Request Data Trial" />

</div>
        </div>
        <div className="header-right">
         <img src={header} alt="SBA header" />
        </div>



      </section>
      {/* about us */}
      <section className="about-container">
      <h2>Why SBA Research</h2>
      <p>Over 70 years of specialist coverage combined with modern institutional delivery infrastructure</p> 
      <div className="about-card-container">
     <AboutCard icon={about1} title="Specialist Coverage" content='Direct sourcing relationships with exchanges across sub-Saharan Africa, the Middle East and West Africa with clean, daily-priced data.' />
     <AboutCard icon={about2}  title="Enterprise Reliability" content='Production-grade database infrastructure with SLA guarantees, version control, and auditable correction trails.'  />
     <AboutCard icon={about3}  title="Integration Ready"  content='Fixed-schema deliveries, API access, and machine-readable formats designed for institutional systems.' />
      
      </div>
      </section>
      {/* services */}
      <section className="about-container services">
      <h2>Our Products </h2>
      <p>Comprehensive coverage of African and frontier markets delivered in institutional formats</p> 
      <div className="services-card-container">
      <ProductCard
  title="EOD Pricing Data"
  content="Over 25 years of frontier market end-of-day delivery with authoritative close definitions, universe completeness, and price integrity."
  image={product1}
  icon={check}
  features={[
    "Wide range of hard-to-get frontier market EOD data",
    "Authoritative Close Definitions",
    "Universe Completeness & Accuracy",
    "Corporate Action Alignment",
    "Stable Schema & Version Control",
  ]}
/>
<ProductCard
  title="Corporate Actions Data"
  content="27 years of sourcing, cleaning and delivering actionable corporate actions with full event lifecycle and source evidence."
  image={product2}
  icon={check}
  features={[
    "Time and latency controls",
    "Accurate Event Integrity & Lifecycle Coverage",
    "Standard Taxonomy & Completeness",
    "Auditable Source Transparency",
    "Machine Readable Formats",
  ]}
/>
<ProductCard
  title="Social Impact Valuations"
  content="Decision-level data that goes beyond advocacy narratives with robust measurement infrastructure and monetized social value."
  image={product3}
  icon={check}
  features={[
    "Time and latency controls",
    "Accurate Event Integrity & Lifecycle Coverage",
    "Standard Taxonomy & Completeness",
    "Auditable Source Transparency",
    "Machine Readable Formats",
  ]}
/>
      
      </div>
      </section>

        {/* Principles */}
        <section className=" about-container principles-container">
      <h2>The Seven SBA Princuples </h2>
      <p>Our principles are how we see the world, how we interact with information.</p> 
      <div className="principle-card-container">

      <Principles
  number= {principle1}
  title="Begin and end with integrity."
  content="Our principles are how we see the world, how we interact with information,"
/>

<Principles
  number= {principle2}
  title="Respect time, cycles, and context."
  content="We understand market timing and the specific needs of frontier economies."
/>

<Principles
  number= {principle3}
  title="Seek what endures."
  content="We build systems designed for long-term value and institutional trust."
/>
<Principles
  number= {principle4}
  title="Act with independence  & responsibility."
  content="We maintain editorial independence in how we measure and report on markets."
/>
<Principles
    number= {principle5}
  title="Honour order, proportions, & measures."
  content="Data accuracy and proper scale are fundamental to everything we deliver."
/>
<Principles
  number= {principle6}
  title="Design to enable wise action."
  content="Our products are designed so clients can make confident, informed decisions."
/>
<Principles
    number= {principle7}
  title="Build for continuity beyond individuals."
  content="Our systems ensure stability and institutional continuity regardless of personnel changes."
/>
      
      </div>
      </section>

              {/* Cta */}

      <section className="about-container cta-container"> 
        <div className="cta-card-container">
    <h2>
    Ready to Transform Your Market Data Integration?
    </h2>

    <p>
    Join leading data vendors, research platforms, and financial institutions using SBA Research for authoritative African and frontier market data.
    </p>

<div className="cta-button">
<Button2 size='16px'  title='Request a Trial' />
</div>
 
    </div>
      </section>

                 {/* Contact */}

    <section className="contact-container"> 
        <div className="contact-left-container">
    <h2>
    Ready to Transform Your Market Data Integration?
    </h2>

    <p>
    Join leading data vendors, research platforms, and financial institutions using SBA Research for authoritative African and frontier market data.
    </p>

<div className="contact-right-container">
  <p>
  Leave your detail, and get a call back from our experts.
  </p>
</div>
 
    </div>
      </section>


    </div>
  );
};

export default App;
