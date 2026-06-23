import React, { useState, useRef } from 'react';
import "./portal.css";
import productLogo from "../../assets/lockKey.png";
import PortalCard from "./PortalCard";

import arrow from "../../assets/download-arrow.png";
import arrowDown from "../../assets/download-arrow-down.png"

const Portal = () => {
    const contentRef = useRef(null);
  const [activeTab, setActiveTab] = useState("sla");

  const slaCards = [
    {
      image: productLogo,
      title: "Enterprise Reliability",
      content: "Production-grade database infrastructure with SLA guarantees, version control, and auditable correction trails.",
    },
    {
        image: productLogo,
        title: "Enterprise Reliability",
        content: "Production-grade database infrastructure with SLA guarantees, version control, and auditable correction trails.",
      },
      {
        image: productLogo,
        title: "Enterprise Reliability",
        content: "Production-grade database infrastructure with SLA guarantees, version control, and auditable correction trails.",
      },
      {
        image: productLogo,
        title: "Enterprise Reliability",
        content: "Production-grade database infrastructure with SLA guarantees, version control, and auditable correction trails.",
      },
  ];

  return (
    <div className="portal-container">
      <div className="portal-text">
        <h1>Client Portal</h1>
        <p>
          Access your data, monitor SLAs, manage support tickets, and configure
          API connections
        </p>

        <div className="portal-menu">
          <p
            className={activeTab === "sla" ? "active" : ""}
            onClick={() => setActiveTab("sla")}
          >
            SLA Performance
          </p>

          <p
            className={activeTab === "data" ? "active" : ""}
            onClick={() => setActiveTab("data")}
          >
            Data API & FTP
          </p>

          <p
            className={activeTab === "support" ? "active" : ""}
            onClick={() => setActiveTab("support")}
          >
            Support & Tickets
          </p>

          <p
            className={activeTab === "downloads" ? "active" : ""}
            onClick={() => setActiveTab("downloads")}
          >
            Downloads
          </p>
        </div>
      </div>

      <div  className="portal-bottom-container"> 
        {activeTab === "sla" && (
         <div className="portal-card-container">
         {slaCards.map((card, index) => (
           <PortalCard
             key={index}
             image={card.image}
             title={card.title}
             content={card.content}
           />
         ))}
       </div>
        )}

        {activeTab === "data" && (
            <div className="data-portal-container">
          <div className="portal-card">
            <h2>REST API Access</h2>
            <p>Production-grade database infrastructure with SLA guarantees, version control, and auditable correction trails.</p>
            <div className="product-data-container">
                <p>GET /v1/instruments?exchange_mic=XNSE</p>
                <p>GET /v1/prices?sba_id=NG000123&date_from=2026-01-01</p>
                <p>GET /v1/events?event_type=DIVIDEND&ex_date_from=2026-01-01</p>
                <p>GET /v1/quality/{'{exchange_mic}'}?date_from=2026-01-01</p>
            </div>
            <div className="product-data-button">
                <p>Configure API Key</p>
            </div>
          </div>
          <div className="portal-card">
            <h2>SFTP Download</h2>
            <p>Automated batch delivery with daily file packages including data, manifests, and quality reports.</p>
            <div className="product-data-container">
                <p>{'sftp>'} cd /data/[CLIENT_ID]/[YYYYMMDD]</p>
                <p>{'sftp>'} get EOD_NG_20260520.csv</p>
                <p>{'sftp>'} get EVENTS_NG_20260520.csv</p>
                <p>{'sftp>'} get manifest.json</p>
            </div>
            <div style={{width: "240px"}} className="product-data-button">
                <p>Configure FTP Credentials</p>
            </div>
          </div>
          </div>
        )}

        {activeTab === "support" && (
          <div className="portal-card">
            <h3>Support Ticketing systems</h3>
            <p>Create and track support tickets for data issues, technical questions, and integration support.</p>
            <div className="support-card-container">
                <div className="support-card">
                    <h5>Open Tickets</h5>
                    <p>3</p>
                </div>
                <div className="support-card">
                    <h5>Avg Response Time</h5>
                    <p>4 hours</p>
                </div>
                <div className="support-card">
                    <h5>Resolution Rate</h5>
                    <p>99%</p>
                </div>
            </div>
            <div style={{width: "190px"}} className="product-data-button">
                <p>Create New Ticket</p>
            </div>
          </div>
        )}

        {activeTab === "downloads" && (
          <div className="portal-card">
          <h3>Support Ticketing systems</h3>
          <p>Create and track support tickets for data issues, technical questions, and integration support.</p>
          <div className="download-card-container">
              <div className="download-container">
                  <h5>Documentation</h5>
                  <div className="download-card"> 
                    <p>API Reference Guide</p>
                    <img src={arrow} alt="Download Arrow" />
                    </div>
                    <div className="download-card"> 
                    <p>Data Dictionary</p>
                    <img src={arrow} alt="Download Arrow" />
                    </div>
                    <div className="download-card"> 
                    <p>Integration Guide</p>
                    <img src={arrow} alt="Download Arrow" />
                    </div>
                    <div className="download-card"> 
                    <p>Sample Files</p>
                    <img src={arrow} alt="Download Arrow" />
                    </div>
              </div>
              <div className="download-container">
                  <h5>Recent Files</h5>
                  <div className="download-card"> 
                    <p>EOD_NG_20260520.csv</p>
                    <div className="download-card-text"> 
                        <p>2.4MB</p>
                    <img src={arrowDown} alt="Download Arrow" />
                    </div>
           
                    </div>
                    <div className="download-card"> 
                    <p>EVENTS_NG_20260520.csv</p>
                    <div className="download-card-text"> 
                        <p>850KB</p>
                    <img src={arrowDown} alt="Download Arrow" />
                    </div>
                    </div>
                    <div className="download-card"> 
                    <p>quality_report_20260520.pdf</p>
                    <div className="download-card-text"> 
                        <p>340KB</p>
                    <img src={arrowDown} alt="Download Arrow" />
                    </div>
                    </div>
                    <div className="download-card"> 
                    <p>manifest_20260520.json</p>
                    <div className="download-card-text"> 
                        <p>12KB</p>
                    <img src={arrowDown} alt="Download Arrow" />
                    </div>
                    </div>
              </div>
             
          </div>
          
        </div>
        )}
      </div>
    </div>
  );
};

export default Portal;