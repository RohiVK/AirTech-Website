'use client';

import React from 'react';

export default function HomePage() {
  const toggleSplitAc = (element: HTMLElement) => {
    const unit = element.closest('.split-ac-unit');
    if (!unit) return;
    const wasOpen = unit.classList.contains('is-open');

    document.querySelectorAll('.split-ac-unit').forEach((u) => {
      u.classList.remove('is-open');
      const tempDisplay = u.querySelector('.ac-led-temp');
      if (tempDisplay) {
        tempDisplay.innerHTML = '<span class="temp-val">--</span><span class="temp-unit">&deg;C</span>';
      }
    });

    if (!wasOpen) {
      unit.classList.add('is-open');
      const tempDisplay = unit.querySelector('.ac-led-temp');
      if (tempDisplay) {
        tempDisplay.innerHTML = '<span class="temp-val">24</span><span class="temp-unit">&deg;C</span>';
      }
    }
  };

  return (
    <main>
      

  {/*  ======================================================================
       SECTION 01 — HERO (Instant Animated Counters at Start + Scroll Down)
       ======================================================================  */}
  <section className="hero-wrapper" id="hero">
    <div className="container-xl">
      <div className="row align-items-center g-5">

        {/*  Hero Content Column  */}
        <div className="col-lg-7">
          <h1 className="hero-display-title animate-hero-2 mb-3">
            Comfort. <br />
            <span className="text-gradient-teal">Performance.</span> <br />
            Reliability.
          </h1>

          <p className="hero-lead-text animate-hero-3 mb-4 pe-lg-4">
            Delivering dependable air-conditioning solutions for residential and commercial spaces through experience,
            expertise and a commitment to quality.
          </p>

          <div className="d-flex flex-wrap gap-3 animate-hero-4 mb-4">
            <a href="#residential" className="btn btn-primary-custom px-4 py-3">
              <span>Explore Our Services</span>
              <svg width="17" height="17" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>

            <a href="#contact" className="btn btn-secondary-custom px-4 py-3">
              <span>Get in Touch</span>
            </a>
          </div>

          {/*  Trust Numbers Strip (Runs Immediately at Start)  */}
          <div className="hero-metrics-box animate-hero-5">
            <div className="row g-3 text-center text-sm-start">
              <div className="col-sm-4 border-end-sm">
                <div className="metric-number-display">
                  <span data-counter="22">0</span><span>+</span>
                </div>
                <div className="metric-label-text">Years in Chennai</div>
              </div>

              <div className="col-sm-4 border-end-sm">
                <div className="metric-number-display">
                  <span>XXX</span><span>+</span>
                </div>
                <div className="metric-label-text">Units Installed</div>
              </div>

              <div className="col-sm-4">
                <div className="metric-number-display">
                  <span data-counter="100">0</span><span>%</span>
                </div>
                <div className="metric-label-text">Factory-Trained Team</div>
              </div>
            </div>
          </div>
        </div>

        {/*  Hero Visual Showcase (Hidden on Mobile view alone, no hover/title)  */}
        <div className="col-lg-5 d-none d-lg-block animate-hero-image">
          <div className="hero-img-box">
            <img src="/assets/images/hero-landing.jpg"
              alt="AirTech Hitachi Inverter Air Conditioning in Modern Living Room" className="img-fluid" />
          </div>
        </div>

      </div>

    </div>
  </section>

  {/*  ======================================================================
       SECTION 02 — ABOUT AIRTECH
       ======================================================================  */}
  <section className="section-padding bg-light" id="about">
    <div className="container-xl">
      <div className="row align-items-center g-5">

        {/*  Visual Showcase Column  */}
        <div className="col-lg-5" data-aos="fade-right">
          <div className="about-photo-wrapper">
            <img src="/assets/images/about-company.jpg" alt="AirTech Engineering Team and Operations in Chennai"
              className="img-fluid" />

            <div className="about-floating-experience">
              <div className="experience-years-num">
                <span>22+</span>
              </div>
              <div className="small text-white-50 mt-2">
                <strong>Years of Excellence</strong><br />
                Pioneering high-reliability residential & commercial climate engineering across Tamil Nadu.
              </div>
            </div>
          </div>
        </div>

        {/*  Editorial Content Column  */}
        <div className="col-lg-7" data-aos="fade-left">
          <div className="text-uppercase fw-bold small text-success mb-2" style={{"letterSpacing":"0.1em"}}>About AirTech</div>
          <h2 className="display-6 fw-bold mb-4">Two Decades of Cooling Integrity and State-Wide Impact.</h2>

          <p className="mb-3">
            Founded in <strong>2003</strong> as <strong>Airtech Services</strong>, the company started as a focused, service-first enterprise built on hands-on engineering, honest advice, and dependable after-sales care across Chennai.
          </p>
          <p className="mb-4">
            In <strong>2004</strong>, the firm was renamed <strong>AirTech</strong> and officially partnered with <strong>Hitachi as an Authorized Dealer</strong>. From that pivotal milestone onward, AirTech expanded to become a key contributor in modernizing Tamil Nadu's cooling landscape, engineering reliable climate systems for prominent hospitals, educational institutions, commercial facilities, and luxury residences.
          </p>

          <div className="row g-3 mb-4">
            <div className="col-sm-6" data-aos="zoom-in" data-aos-delay="100">
              <div className="p-3 bg-white rounded-3 border h-100 shadow-sm">
                <div className="fw-bold text-dark mb-1">
                  Coastal Climate Specialization
                </div>
                <p className="small text-secondary mb-0">Custom heat-load sizing and anti-corrosive fin protection engineered specifically for Tamil Nadu’s coastal humidity and peak summer temperatures.</p>
              </div>
            </div>

            <div className="col-sm-6" data-aos="zoom-in" data-aos-delay="200">
              <div className="p-3 bg-white rounded-3 border h-100 shadow-sm">
                <div className="fw-bold text-dark mb-1">
                  Factory-Trained Engineering Team
                </div>
                <p className="small text-secondary mb-0">All installations, nitrogen-purged brazing, and commissioning are executed exclusively by certified, Hitachi-trained technicians.</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/*  The Man Behind AirTech: Executive Showcase  */}
      <div className="proprietor-full-showcase mt-5 pt-5 border-top" id="proprietor" data-aos="fade-up">
        {/* Section Header */}
        <div className="text-center mb-5" data-aos="fade-up">
          <div className="text-uppercase fw-bold small text-success mb-2" style={{"letterSpacing":"0.12em"}}>Leadership &amp; Vision</div>
          <h2 className="display-6 fw-bold mb-3">The Man Behind AirTech</h2>
          <p className="lead text-dark fw-semibold mx-auto mb-0" style={{"maxWidth":"720px"}}>
            Building lasting trust through direct accountability, hands-on engineering, and genuine care for every client.
          </p>
        </div>

        {/* Story & Portrait Row */}
        <div className="row align-items-center g-4 g-lg-5 mb-4">
          {/* Proprietor Portrait Column */}
          <div className="col-lg-5 col-md-5" data-aos="fade-right">
            <div className="proprietor-portrait-frame">
              <img src="/assets/images/proprietor-portrait.jpg" alt="P.V. Kumar, Founder and Proprietor of AirTech"
                className="img-fluid" />
            </div>
          </div>

          {/* Story Column */}
          <div className="col-lg-7 col-md-7" data-aos="fade-left">
            <p className="proprietor-story-p mb-3">
              When P.V. Kumar started Airtech Services in <strong>2003</strong>, the market treated air conditioning as just another retail appliance sold across the counter. Recognizing that genuine cooling comfort requires scientific discipline and long-term care, he built the company on a simple personal code: climb the ladder yourself, inspect every copper joint, and never recommend equipment a client doesn't truly need.
            </p>
            <p className="proprietor-story-p mb-0">
              His reputation for uncompromising standards earned the official <strong>Hitachi dealership in 2004</strong>, giving birth to <strong>AirTech</strong>. With P.V. Kumar at the helm, the company grew from servicing neighborhood homes into a respected HVAC powerhouse entrusted with central VRF installations across Tamil Nadu's critical hospitals, major institutions, and luxury estates. Even after two decades, his philosophy remains the heartbeat of the organization: honest guidance upfront, zero shortcuts during installation, and being there whenever a customer calls.
            </p>
          </div>
        </div>

        {/* Note from the Proprietor Banner */}
        <div className="row justify-content-center" data-aos="fade-up">
          <div className="col-lg-11 col-xl-10">
            <div className="proprietor-note-card">
              <div className="proprietor-note-label">A Personal Note from the Proprietor</div>
              <p className="proprietor-note-text">
                When someone invites us to cool their home or workplace, that trust is personal to me. We began in 2003 with our tools and our word. Over twenty years later, as our installations keep growing across Tamil Nadu, that founding promise has never changed: treat every customer's home like our own, give honest engineering advice, and stand firmly behind every unit we install.
              </p>
              <div className="proprietor-note-footer">
                <div className="proprietor-note-author">P.V. Kumar</div>
                <div className="proprietor-note-role">Founder &amp; Managing Proprietor</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/*  Recognition & Awards Showcase Image Carousel (Hidden temporarily)  */}
      <div className="about-awards-gallery mt-5 pt-4 border-top d-none" id="awards-section" aria-hidden="true" data-aos="fade-up">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end mb-4 position-relative" style={{"zIndex":"1"}}>
          <div>
            <div className="text-uppercase fw-bold small text-success mb-1" style={{"letterSpacing":"0.1em"}}>Recognitions &
              Milestones</div>
            <h3 className="h4 fw-bold mb-0">Two Decades of Hitachi Excellence & Service Honours</h3>
          </div>
        </div>

        {/*  Awards Image Carousel  */}
        <div id="awardsCarousel" className="carousel slide position-relative" style={{"zIndex":"10"}} data-bs-ride="carousel" data-bs-interval="4000"
          data-bs-pause="false" data-bs-keyboard="false" data-bs-touch="true">
          <div className="carousel-inner">
            {/*  Slide 01  */}
            <div className="carousel-item active">
              <div className="row g-4">
                {/*  Award 1  */}
                <div className="col-md-6">
                  <div className="award-image-card">
                    <div className="award-card-media">
                      <img src="/assets/images/award-trophy-1.jpg" alt="Best Dealer Award for Sales & Engineering"
                        className="award-img" />
                    </div>
                    <div className="award-card-body">
                      <h4 className="award-panel-title">Best Dealer Award for Sales & Engineering</h4>
                    </div>
                  </div>
                </div>

                {/*  Award 2  */}
                <div className="col-md-6">
                  <div className="award-image-card">
                    <div className="award-card-media">
                      <img src="/assets/images/award-trophy-2.jpg" alt="Legacy Dealer Milestone Trophy"
                        className="award-img" />
                    </div>
                    <div className="award-card-body">
                      <h4 className="award-panel-title">Legacy Dealer Milestone Trophy</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/*  Slide 02  */}
            <div className="carousel-item">
              <div className="row g-4">
                {/*  Award 3  */}
                <div className="col-md-6">
                  <div className="award-image-card">
                    <div className="award-card-media">
                      <img src="/assets/images/award-trophy-3.jpg"
                        alt="Japanese Engineering Protocol Citation" className="award-img" />
                    </div>
                    <div className="award-card-body">
                      <h4 className="award-panel-title">Japanese Engineering Protocol Citation</h4>
                    </div>
                  </div>
                </div>

                {/*  Award 4  */}
                <div className="col-md-6">
                  <div className="award-image-card">
                    <div className="award-card-media">
                      <img src="/assets/images/award-trophy-4.jpg"
                        alt="Premier AMC Service Excellence Award" className="award-img" />
                    </div>
                    <div className="award-card-body">
                      <h4 className="award-panel-title">Premier AMC Service Excellence Award</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/*  Carousel Indicators  */}
          <div className="carousel-indicators position-static mt-4 mb-0 gap-2 justify-content-center">
            <button type="button" data-bs-target="#awardsCarousel" data-bs-slide-to="0" className="active"
              aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#awardsCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
          </div>
        </div>
      </div>
    </div>
  </section>

  {/*  ======================================================================
       ESTEEMED CLIENTS & CORPORATE PARTNERS (Logo Carousel)
       ======================================================================  */}
  <section className="clients-strip-wrapper py-5 bg-white border-bottom" id="clients">
    <div className="container-xl">
      <div className="mb-4" data-aos="fade-up">
        <span className="text-uppercase fw-bold text-success small" style={{"letterSpacing":"0.12em"}}>Enterprise
          Portfolio</span>
        <h3 className="h5 fw-bold text-dark mb-0 mt-1">Trusted by Chennai's Foremost Enterprises, Healthcare Leaders &
          Luxury Estates</h3>
      </div>

      {/*  Seamless Continuous Logo Ticker Strip (No Separate Cards, Generic & Normal)  */}
      <div className="client-logo-ticker-container" data-aos="fade-up">
                        <div className="client-logo-track">
          {/*  Set 01: Authentic Client Logos  */}
          <div className="client-logo-item" title="Anna University">
            <img src="/assets/images/clients/anna-university.png" alt="Anna University Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" title="Sri Ramachandra Medical Centre">
            <img src="/assets/images/clients/ramachandra-hospital.png" alt="Sri Ramachandra Medical Centre Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" title="Vodafone Idea (Vi)">
            <img src="/assets/images/clients/vodafone-idea.png" alt="Vodafone Idea (Vi) Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" title="VS Hospitals">
            <img src="/assets/images/clients/vs-hospital.png" alt="VS Hospitals Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" title="Decathlon Sports">
            <img src="/assets/images/clients/decathlon.png" alt="Decathlon Sports Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" title="Prabha Automotive Engineers">
            <img src="/assets/images/clients/prabha-automotive.png" alt="Prabha Automotive Engineers Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" title="Craftsman Automation">
            <img src="/assets/images/clients/craftsman.png" alt="Craftsman Automation Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" title="Wipro Infrastructure Engineering">
            <img src="/assets/images/clients/wipro.png" alt="Wipro Infrastructure Engineering Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" title="Reliance">
            <img src="/assets/images/clients/reliance.png" alt="Reliance Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" title="Accel Limited">
            <img src="/assets/images/clients/accel.png" alt="Accel Limited Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" title="AG Hospital">
            <img src="/assets/images/clients/ag-hospital.png" alt="AG Hospital Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" title="Hathway Broadband">
            <img src="/assets/images/clients/hathway.png" alt="Hathway Broadband Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" title="Haven Sampoorna Catering">
            <img src="/assets/images/clients/sampoorna-catering.png" alt="Haven Sampoorna Catering Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" title="Fever 104 FM">
            <img src="/assets/images/clients/fever-fm.png" alt="Fever 104 FM Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" title="GenXlead">
            <img src="/assets/images/clients/genx-led.png" alt="GenXlead Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" title="Income Tax Department, Govt of India">
            <img src="/assets/images/clients/income-tax.png" alt="Income Tax Department, Govt of India Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" title="Green Trends">
            <img src="/assets/images/clients/green-trends.png" alt="Green Trends Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" title="NLC India Limited">
            <img src="/assets/images/clients/nlc-india.png" alt="NLC India Limited Official Logo" className="client-logo-img" loading="lazy" />
          </div>

          {/*  Set 02: Duplicate for Seamless Infinite Marquee Loop  */}
          <div className="client-logo-item" aria-hidden="true" title="Anna University">
            <img src="/assets/images/clients/anna-university.png" alt="Anna University Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" aria-hidden="true" title="Sri Ramachandra Medical Centre">
            <img src="/assets/images/clients/ramachandra-hospital.png" alt="Sri Ramachandra Medical Centre Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" aria-hidden="true" title="Vodafone Idea (Vi)">
            <img src="/assets/images/clients/vodafone-idea.png" alt="Vodafone Idea (Vi) Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" aria-hidden="true" title="VS Hospitals">
            <img src="/assets/images/clients/vs-hospital.png" alt="VS Hospitals Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" aria-hidden="true" title="Decathlon Sports">
            <img src="/assets/images/clients/decathlon.png" alt="Decathlon Sports Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" aria-hidden="true" title="Prabha Automotive Engineers">
            <img src="/assets/images/clients/prabha-automotive.png" alt="Prabha Automotive Engineers Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" aria-hidden="true" title="Craftsman Automation">
            <img src="/assets/images/clients/craftsman.png" alt="Craftsman Automation Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" aria-hidden="true" title="Wipro Infrastructure Engineering">
            <img src="/assets/images/clients/wipro.png" alt="Wipro Infrastructure Engineering Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" aria-hidden="true" title="Reliance">
            <img src="/assets/images/clients/reliance.png" alt="Reliance Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" aria-hidden="true" title="Accel Limited">
            <img src="/assets/images/clients/accel.png" alt="Accel Limited Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" aria-hidden="true" title="AG Hospital">
            <img src="/assets/images/clients/ag-hospital.png" alt="AG Hospital Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" aria-hidden="true" title="Hathway Broadband">
            <img src="/assets/images/clients/hathway.png" alt="Hathway Broadband Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" aria-hidden="true" title="Haven Sampoorna Catering">
            <img src="/assets/images/clients/sampoorna-catering.png" alt="Haven Sampoorna Catering Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" aria-hidden="true" title="Fever 104 FM">
            <img src="/assets/images/clients/fever-fm.png" alt="Fever 104 FM Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" aria-hidden="true" title="GenXlead">
            <img src="/assets/images/clients/genx-led.png" alt="GenXlead Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" aria-hidden="true" title="Income Tax Department, Govt of India">
            <img src="/assets/images/clients/income-tax.png" alt="Income Tax Department, Govt of India Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" aria-hidden="true" title="Green Trends">
            <img src="/assets/images/clients/green-trends.png" alt="Green Trends Official Logo" className="client-logo-img" loading="lazy" />
          </div>
          <div className="client-logo-item" aria-hidden="true" title="NLC India Limited">
            <img src="/assets/images/clients/nlc-india.png" alt="NLC India Limited Official Logo" className="client-logo-img" loading="lazy" />
          </div>
        </div>
      </div>
    </div>
  </section>

  {/*  ======================================================================
       SECTION 03 — RESIDENTIAL AIR-CONDITIONING (Expanded with Tonnage & Scale)
       ======================================================================  */}
  <section className="section-padding bg-white" id="residential">
    <div className="container-xl">

      <div className="text-center mb-5" data-aos="fade-up">
        <div className="text-uppercase fw-bold small text-info mb-2"
          style={{"color":"var(--airtech-deep-teal) !important","letterSpacing":"0.1em"}}>Residential Climate Engineering
        </div>
        <h2 className="display-6 fw-bold mb-3">Refined Home Comfort, Tailored for Modern Living.</h2>
        <p className="text-secondary mx-auto" style={{"maxWidth":"720px"}}>
          From compact urban apartments in Chennai to expansive luxury villas along ECR and OMR, we provide silent,
          energy-efficient cooling solutions matched with flawless aesthetic architectural integration.
        </p>
      </div>

      {/*  Residential Scale & Tonnage Metric Strip (Runs on Scroll)  */}
      <div className="section-metrics-strip" data-aos="fade-up">
        <div className="row g-4 text-center">
          <div className="col-6 col-lg-3 border-end-lg">
            <div className="section-metric-num">
              <span>XXX</span><span className="accent-sign">+</span>
            </div>
            <div className="section-metric-title">Units Installed in Homes</div>
            <div className="small text-secondary mt-1">Across Metropolitan Chennai</div>
          </div>

          <div className="col-6 col-lg-3 border-end-lg">
            <div className="section-metric-num">
              <span>XXX</span><span className="accent-sign">+</span>
            </div>
            <div className="section-metric-title">Tons (TR) Managed</div>
            <div className="small text-secondary mt-1">Residential Cooling Capacity</div>
          </div>

          <div className="col-6 col-lg-3 border-end-lg">
            <div className="section-metric-num">
              <span>XXX</span><span className="accent-sign">+</span>
            </div>
            <div className="section-metric-title">Luxury Villas Completed</div>
            <div className="small text-secondary mt-1">ECR, OMR & Poes Garden</div>
          </div>

          <div className="col-6 col-lg-3">
            <div className="section-metric-num">
              <span>XXX</span><span className="accent-sign">%</span>
            </div>
            <div className="section-metric-title">First-Time Right Rate</div>
            <div className="small text-secondary mt-1">Certified Hitachi Engineering</div>
          </div>
        </div>
      </div>

      <div className="row align-items-center g-4 g-lg-5 mb-4">
        <div className="col-lg-6 d-none d-lg-block" data-aos="fade-right">
          <div className="interactive-photo-frame border shadow-sm">
            <img src="/assets/images/residential-ac.jpg"
              alt="Modern Chennai Living Room with Silent Inverter Air Conditioning" className="interactive-photo-img" />
          </div>
        </div>

        <div className="col-12 col-lg-6" data-aos="fade-left">
          <h3 className="h3 fw-bold mb-3">Consultative Sizing & Clean Architectural Installation</h3>
          <p className="mb-4 text-secondary">
            A residential air conditioner is only as dependable as the quality of its installation. At AirTech, our
            factory-certified technicians adhere to strict installation protocols, including nitrogen pressure testing,
            micron-level vacuuming, and vibration isolation, ensuring peak cooling performance and years of
            trouble-free operation under Chennai's coastal weather.
          </p>

          <ul className="list-unstyled d-flex flex-column gap-3 mb-4">
            <li className="border-start border-2 ps-3" style={{"borderColor":"var(--airtech-green) !important"}}>
              <span className="d-block fw-bold text-dark">Scientific Heat Load Calculations</span>
              <span className="text-secondary small">Precise tonnage analysis factoring window orientation, glass solar heat
                gain coefficient (SHGC), and terrace ceiling insulation.</span>
            </li>
            <li className="border-start border-2 ps-3" style={{"borderColor":"var(--airtech-turquoise) !important"}}>
              <span className="d-block fw-bold text-dark">Aesthetic Concealed Architectural Piping</span>
              <span className="text-secondary small">Refrigerant piping and condensate drain routes routed through walls in
                coordination with your interior architects.</span>
            </li>
            <li className="border-start border-2 ps-3" style={{"borderColor":"var(--airtech-deep-teal) !important"}}>
              <span className="d-block fw-bold text-dark">Authentic Hitachi Warranty</span>
              <span className="text-secondary small">Direct serial registration providing authentic manufacturer coverage
                and guaranteed genuine Hitachi spares.</span>
            </li>
          </ul>


        </div>
      </div>

      {/*  4 Comprehensive Residential Service Cards  */}
      <div className="row g-4">
        <div className="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="100">
          <div className="feature-service-card h-100">
            <div>
              <div className="service-card-icon">
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <h4 className="h5 fw-bold mb-2">Hitachi Inverter Split Series</h4>
              <p className="small text-secondary mb-3">1.0 TR to 2.0 TR 5-star dual-inverter units with FrostWash
                self-cleaning technology, maintaining 100% rated cooling even at 52°C ambient temperatures.</p>
            </div>
            <a href="#contact" className="btn btn-secondary-custom btn-sm w-100 mt-auto">Get Recommendation</a>
          </div>
        </div>

        <div className="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="200">
          <div className="feature-service-card h-100">
            <div>
              <div className="service-card-icon">
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                </svg>
              </div>
              <h4 className="h5 fw-bold mb-2">Multi-Split & Villa Concealed</h4>
              <p className="small text-secondary mb-3">Engineered for duplex villas and penthouses. Connect up to 5 indoor
                zones to a single quiet outdoor unit, keeping building balconies uncluttered and pristine.</p>
            </div>
            <a href="#contact" className="btn btn-secondary-custom btn-sm w-100 mt-auto">Explore Villa Solutions</a>
          </div>
        </div>

        <div className="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="300">
          <div className="feature-service-card h-100">
            <div>
              <div className="service-card-icon">
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 00-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <h4 className="h5 fw-bold mb-2">Coastal Humidity Control</h4>
              <p className="small text-secondary mb-3">Customized dehumidification profiles and Gold Fin anti-saline
                condenser protection specifically calibrated to withstand Chennai's high coastal corrosion.</p>
            </div>
            <a href="#contact" className="btn btn-secondary-custom btn-sm w-100 mt-auto">Explore Protection</a>
          </div>
        </div>

        <div className="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay="400">
          <div className="feature-service-card h-100">
            <div>
              <div className="service-card-icon">
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h4 className="h5 fw-bold mb-2">Residential AMC & Servicing</h4>
              <p className="small text-secondary mb-3">Quarterly high-pressure foam coil washing, operating pressure
                diagnostic audits, and priority same-day breakdown response with zero hidden labor charges.</p>
            </div>
            <a href="#contact" className="btn btn-secondary-custom btn-sm w-100 mt-auto">Book Service / AMC</a>
          </div>
        </div>
      </div>

    </div>
  </section>

  {/*  ======================================================================
       SECTION 04 — COMMERCIAL AIR-CONDITIONING (Expanded with Tonnage & Scale)
       ======================================================================  */}
  <section className="section-padding commercial-dark-section" id="commercial">
    <div className="container-xl">

      <div className="text-center mb-5" data-aos="fade-up">
        <div className="text-uppercase fw-bold small text-info mb-2"
          style={{"color":"#8be3e8 !important","letterSpacing":"0.1em"}}>Commercial Engineering & Enterprise HVAC</div>
        <h2 className="display-6 fw-bold mb-3">Centralized Climate Systems for Demanding Enterprise Spaces.</h2>
        <p className="mx-auto" style={{"maxWidth":"720px","color":"#c4d8dc"}}>
          Engineered for corporate headquarters, IT parks, healthcare multi-site networks, and cleanrooms requiring
          uninterrupted thermal control, high part-load energy efficiency, and contractual uptime SLAs.
        </p>
      </div>

      {/*  Commercial Scale & Tonnage Handled Metric Strip (Runs on Scroll)  */}
      <div className="section-metrics-strip dark-strip" data-aos="fade-up">
        <div className="row g-4 text-center">
          <div className="col-md-4 border-end-md">
            <div className="section-metric-num">
              <span>XXX</span><span className="accent-sign">+</span>
            </div>
            <div className="section-metric-title">Tons (TR) Commissioned</div>
            <div className="small mt-1" style={{"color":"#9cb1bc"}}>Commercial Capacity Delivered</div>
          </div>

          <div className="col-md-4 border-end-md">
            <div className="section-metric-num">
              <span>XXX</span><span className="accent-sign">+</span>
            </div>
            <div className="section-metric-title">Commercial Projects Built</div>
            <div className="small mt-1" style={{"color":"#9cb1bc"}}>IT Towers, Hospitals & Factories</div>
          </div>

          <div className="col-md-4">
            <div className="section-metric-num">
              <span>XXX</span><span className="accent-sign">+</span>
            </div>
            <div className="section-metric-title">Active Enterprise AMCs</div>
            <div className="small mt-1" style={{"color":"#9cb1bc"}}>Continuous Service Contracts</div>
          </div>
        </div>
      </div>

      <div className="row align-items-center g-4 g-lg-5 mb-4">
        <div className="col-lg-6" data-aos="fade-right">
          <p className="lead text-white mb-4">
            Commercial air conditioning demands uncompromising technical rigor: precise heat load simulations, duct
            aerodynamic balancing, seasonal part-load efficiency, and zero unscheduled downtime.
          </p>

          <div className="d-flex gap-3 mb-4">
            <div className="commercial-feature-icon-box flex-shrink-0">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <h4 className="h6 fw-bold text-white mb-1">Hitachi SET-FREE VRF / VRV Central Infrastructure</h4>
              <p className="small mb-0" style={{"color":"#c4d8dc"}}>Scalable modular outdoor units up to 96 HP per bank.
                Provides simultaneous cooling and heating, individual tenant power consumption metering, and seamless
                BACnet/Modbus BMS integration.</p>
            </div>
          </div>

          <div className="d-flex gap-3 mb-4">
            <div className="commercial-feature-icon-box flex-shrink-0">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h4 className="h6 fw-bold text-white mb-1">Guaranteed Comprehensive Commercial AMCs</h4>
              <p className="small mb-0" style={{"color":"#c4d8dc"}}>Contractual uptime guarantees, designated lead engineers,
                quarterly oil & compressor health audits, and direct factory spare availability.</p>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-6 mt-4 mt-lg-0" data-aos="fade-left">
          <div className="interactive-photo-frame border border-white border-opacity-25 shadow-lg">
            <img src="/assets/images/commercial-hvac.jpg"
              alt="AirTech Commercial HVAC Rooftop and Central Plant Installation" className="interactive-photo-img" />
          </div>
        </div>
      </div>

      {/*  Sector Specializations Grid (6 Key Sectors)  */}
      <div className="row g-3 mb-5">
        <div className="col-sm-6 col-lg-4" data-aos="zoom-in" data-aos-delay="100">
          <div className="commercial-sector-card h-100">
            <h4 className="h6 fw-bold text-white mb-2">Corporate Towers & IT Corridors</h4>
            <p className="small mb-0">High-efficiency round-flow cassettes and ducted air handlers maintaining quiet,
              uniform temperature across dense workstation floors and conference suites.</p>
          </div>
        </div>

        <div className="col-sm-6 col-lg-4" data-aos="zoom-in" data-aos-delay="200">
          <div className="commercial-sector-card h-100">
            <h4 className="h6 fw-bold text-white mb-2">Healthcare, Hospitals & Diagnostic Labs</h4>
            <p className="small mb-0">Precision positive pressure ventilation, cleanroom HEPA terminal filters, and strict
              45%-55% RH humidity stabilization for MRI and surgical suites.</p>
          </div>
        </div>

        <div className="col-sm-6 col-lg-4" data-aos="zoom-in" data-aos-delay="300">
          <div className="commercial-sector-card h-100">
            <h4 className="h6 fw-bold text-white mb-2">Manufacturing, Cleanrooms & R&D</h4>
            <p className="small mb-0">Engineered process cooling, heavy-duty scroll/screw packaged units, and high-ambient
              condensers built for industrial parks in Sriperumbudur and Oragadam.</p>
          </div>
        </div>

        <div className="col-sm-6 col-lg-4" data-aos="zoom-in" data-aos-delay="400">
          <div className="commercial-sector-card h-100">
            <h4 className="h6 fw-bold text-white mb-2">Flagship Retail Showrooms</h4>
            <p className="small mb-0">Aesthetic high-capacity concealable climate systems engineered for luxury automotive
              and jewelry flagships with high customer footfalls and glass heat gain.</p>
          </div>
        </div>

        <div className="col-sm-6 col-lg-4" data-aos="zoom-in" data-aos-delay="500">
          <div className="commercial-sector-card h-100">
            <h4 className="h6 fw-bold text-white mb-2">Hospitality & Luxury Hotels</h4>
            <p className="small mb-0">Ultra-silent guest room fan coil units (FCU) with whisper-quiet sound decibels,
              centralized guest occupancy sensors, and master chiller integration.</p>
          </div>
        </div>

        <div className="col-sm-6 col-lg-4" data-aos="zoom-in" data-aos-delay="600">
          <div className="commercial-sector-card h-100">
            <h4 className="h6 fw-bold text-white mb-2">Data Centers & Server Infrastructure</h4>
            <p className="small mb-0">High sensible heat ratio (SHR &gt; 0.90) precision air conditioning (PAC) with N+1
              compressor redundancy for uninterrupted server uptime.</p>
          </div>
        </div>
      </div>

      {/*  Commercial Project Delivery Lifecycle Protocol  */}
      <div className="mt-5 pt-4 border-top border-white border-opacity-10" data-aos="fade-up">
        <div className="text-center mb-4">
          <span className="text-uppercase fw-bold text-success small" style={{"letterSpacing":"0.12em"}}>Engineering
            Governance</span>
          <h3 className="h4 fw-bold text-white mb-1">Our 4-Phase Turnkey Commercial HVAC Delivery Protocol</h3>
          <p className="small" style={{"color":"#c4d8dc"}}>Zero shortcuts. Every commercial project is executed under Japanese
            factory commissioning standards.</p>
        </div>

        <div className="row g-3">
          <div className="col-sm-6 col-lg-3">
            <div className="execution-phase-card">
              <div className="execution-phase-num">Phase 01</div>
              <h5 className="h6 fw-bold text-white mb-2">Heat Load Simulation & CAD/BIM</h5>
              <p className="small mb-0" style={{"color":"#c4d8dc"}}>Room-by-room solar gain analysis, psychrometric load curves,
                and 3D clash-free duct layout modeling.</p>
            </div>
          </div>

          <div className="col-sm-6 col-lg-3">
            <div className="execution-phase-card">
              <div className="execution-phase-num">Phase 02</div>
              <h5 className="h6 fw-bold text-white mb-2">SMACNA Duct & Piping Routing</h5>
              <p className="small mb-0" style={{"color":"#c4d8dc"}}>Precision copper line brazing under continuous dry nitrogen
                purging to eliminate internal copper oxide scale.</p>
            </div>
          </div>

          <div className="col-sm-6 col-lg-3">
            <div className="execution-phase-card">
              <div className="execution-phase-num">Phase 03</div>
              <h5 className="h6 fw-bold text-white mb-2">550 PSI Nitrogen Pressure Hold</h5>
              <p className="small mb-0" style={{"color":"#c4d8dc"}}>Mandatory 24-hour high-pressure nitrogen leak test, followed
                by deep electronic vacuum down to 500 microns.</p>
            </div>
          </div>

          <div className="col-sm-6 col-lg-3">
            <div className="execution-phase-card">
              <div className="execution-phase-num">Phase 04</div>
              <h5 className="h6 fw-bold text-white mb-2">Air Balancing & Commissioning</h5>
              <p className="small mb-0" style={{"color":"#c4d8dc"}}>Anemometer CFM balancing, refrigerant weight charging, BMS
                integration, and client engineering team handover.</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>

  {/*  ======================================================================
       SECTION 05 — WHY CHOOSE AIRTECH?
       ======================================================================  */}
  <section className="section-padding why-us-section" id="why-us">
    <div className="container-xl">

      <div className="text-center mb-5" data-aos="fade-up">
        <div className="text-uppercase fw-bold small text-info mb-2"
          style={{"color":"var(--airtech-deep-teal) !important","letterSpacing":"0.12em"}}>Engineering Foundations</div>
        <h2 className="display-6 fw-bold mb-3">Six Pillars of AirTech Reliability</h2>
        <p className="text-secondary mx-auto" style={{"maxWidth":"680px"}}>
          Direct engineering accountability, factory-authorized OEM standards, and decades of proven climate performance
          across Chennai’s residential and enterprise landscape.
        </p>
      </div>

      <div className="row g-4">
        {/*  Pillar 01  */}
        <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="100">
          <div className="why-choose-card">
            <span className="pillar-watermark">01</span>
            <div className="pillar-icon-box">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <circle cx="12" cy="12" r="9" strokeWidth="2" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 7v5l3 3" />
              </svg>
            </div>
            <h3 className="pillar-card-title">Two Decades of Proven Track Record</h3>
            <p className="pillar-card-text">Founded in 2003, AirTech brings over two decades of specialized HVAC
              experience. We have powered Tamil Nadu's climate resilience across demanding summer heatwaves and delivered dependable cooling
              solutions across more than XXX installations.</p>
          </div>
        </div>

        {/*  Pillar 02  */}
        <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="150">
          <div className="why-choose-card">
            <span className="pillar-watermark">02</span>
            <div className="pillar-icon-box">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <circle cx="12" cy="9" r="6" strokeWidth="2" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M8.21 13.89L7 21l5-3 5 3-1.21-7.11" />
              </svg>
            </div>
            <h3 className="pillar-card-title">Official Hitachi Dealership</h3>
            <p className="pillar-card-text">Appointed as an official authorized Hitachi dealer in 2004. Clients receive
              direct factory-supplied units, priority technical escalations, 100% authentic OEM spare parts, and full
              manufacturer warranty coverage.</p>
          </div>
        </div>

        {/*  Pillar 03  */}
        <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="200">
          <div className="why-choose-card">
            <span className="pillar-watermark">03</span>
            <div className="pillar-icon-box">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="pillar-card-title">Factory-Trained & Certified Technicians</h3>
            <p className="pillar-card-text">We uphold uncompromising engineering standards across every installation.
              Every AirTech technician is factory-trained on Hitachi protocols,
              background-verified, and equipped with precision electronic diagnostic instruments.</p>
          </div>
        </div>

        {/*  Pillar 04  */}
        <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="100">
          <div className="why-choose-card">
            <span className="pillar-watermark">04</span>
            <div className="pillar-icon-box">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="pillar-card-title">Transparent & Accountable Proposals</h3>
            <p className="pillar-card-text">Clear, itemized engineering proposals with zero hidden costs. Copper gauge
              thickness, electrical cabling specifications, vibration isolators, and mounting bracket grades are
              documented upfront in writing before work begins.</p>
          </div>
        </div>

        {/*  Pillar 05  */}
        <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="150">
          <div className="why-choose-card">
            <span className="pillar-watermark">05</span>
            <div className="pillar-icon-box">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h3 className="pillar-card-title">Dual Residential & Commercial Mastery</h3>
            <p className="pillar-card-text">From whisper-quiet multi-split installations for coastal luxury residences in
              ECR & Boat Club to multi-floor 100+ Ton VRF installations with building management automation in OMR tech
              parks, our technical capabilities scale seamlessly.</p>
          </div>
        </div>

        {/*  Pillar 06  */}
        <div className="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="200">
          <div className="why-choose-card">
            <span className="pillar-watermark">06</span>
            <div className="pillar-icon-box">
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <circle cx="12" cy="11" r="3" strokeWidth="2" />
              </svg>
            </div>
            <h3 className="pillar-card-title">Proactive Chennai Response Fleet</h3>
            <p className="pillar-card-text">Strategically positioned engineering service vehicles stocked with genuine
              Hitachi diagnostic tools and critical spares cover North, Central, and South Chennai corridors to assure
              swift on-site technical resolution during peak heatwaves.</p>
          </div>
        </div>
      </div>

    </div>
  </section>

  {/*  ======================================================================
       SECTION 06 — TESTIMONIALS (Overhauled Rich Presentation)
       ======================================================================  */}
  <section className="section-padding testimonials-section-rich" id="testimonials">
    <div className="container-xl">

      {/*  Header with Executive Carousel Controls  */}
      <div className="row align-items-end justify-content-between mb-5 position-relative" style={{"zIndex":"1"}} data-aos="fade-up">
        <div className="col-lg-7">
          <div className="text-uppercase fw-bold small text-success mb-2" style={{"letterSpacing":"0.12em"}}>Proven Client
            Performance</div>
          <h2 className="display-6 fw-bold mb-2">Trusted Across Chennai's Enterprises & Luxury Residences.</h2>
          <p className="text-secondary mb-0">Over two decades of verified climate engineering delivered for demanding
            residential and commercial environments.</p>
        </div>
        <div className="col-lg-5 text-lg-end mt-3 mt-lg-0">
          <div className="testimonial-header-nav">
            <button className="testimonial-nav-btn" type="button" data-bs-target="#testimonialsCarousel"
              data-bs-slide="prev" aria-label="Previous client testimonial">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="testimonial-nav-btn" type="button" data-bs-target="#testimonialsCarousel"
              data-bs-slide="next" aria-label="Next client testimonial">
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/*  Testimonials Auto Carousel  */}
      <div id="testimonialsCarousel" className="carousel slide position-relative" style={{"zIndex":"10"}} data-bs-ride="carousel" data-bs-interval="4500"
        data-bs-pause="false" data-bs-keyboard="false" data-bs-touch="true" data-aos="fade-up">

        <div className="carousel-inner">
          {/*  Slide 01  */}
          <div className="carousel-item active">
            <div className="row g-4">
              {/*  Testimonial 01  */}
              <div className="col-lg-6">
                <div className="rich-testimonial-card h-100">
                  <div>
                    <div className="testimonial-card-header">
                      <span className="testimonial-category-badge">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Diagnostic Clinic
                      </span>
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="testimonial-quote-watermark" aria-hidden="true">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>

                    <div className="testimonial-rating-stars">
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    </div>

                    <p className="rich-testimonial-quote">
                      "A reliable cooling system is essential for our diagnostic clinic. We have trusted AirTech with our annual maintenance contract for over four years. Their technicians are prompt, courteous, and always use genuine Hitachi spares. It gives us complete peace of mind."
                    </p>
                  </div>

                  <div className="testimonial-client-meta">
                    <div className="testimonial-avatar-wrapper">
                      <div className="testimonial-client-avatar">NR</div>
                      <span className="testimonial-verified-badge" title="Verified Client">
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </span>
                    </div>
                    <div>
                      <div className="testimonial-client-name">Dr. N. Ramanathan</div>
                      <div className="testimonial-client-role">Clinic Director</div>
                      <div className="testimonial-location-tag">
                        <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Kilpauk, Chennai
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/*  Testimonial 02  */}
              <div className="col-lg-6">
                <div className="rich-testimonial-card h-100">
                  <div>
                    <div className="testimonial-card-header">
                      <span className="testimonial-category-badge">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Corporate Office
                      </span>
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="testimonial-quote-watermark" aria-hidden="true">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>

                    <div className="testimonial-rating-stars">
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    </div>

                    <p className="rich-testimonial-quote">
                      "AirTech managed the complete cassette AC installation across both floors of our office in Guindy. The piping layout was clean, the outdoor stands were fabricated sturdily on the terrace, and airflow across all workstations is perfectly balanced. A truly professional team."
                    </p>
                  </div>

                  <div className="testimonial-client-meta">
                    <div className="testimonial-avatar-wrapper">
                      <div className="testimonial-client-avatar">SV</div>
                      <span className="testimonial-verified-badge" title="Verified Client">
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </span>
                    </div>
                    <div>
                      <div className="testimonial-client-name">S. Venkatesh</div>
                      <div className="testimonial-client-role">Head of Operations</div>
                      <div className="testimonial-location-tag">
                        <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Guindy, Chennai
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/*  Slide 02  */}
          <div className="carousel-item">
            <div className="row g-4">
              {/*  Testimonial 03  */}
              <div className="col-lg-6">
                <div className="rich-testimonial-card h-100">
                  <div>
                    <div className="testimonial-card-header">
                      <span className="testimonial-category-badge">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Architecture Studio
                      </span>
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="testimonial-quote-watermark" aria-hidden="true">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>

                    <div className="testimonial-rating-stars">
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    </div>

                    <p className="rich-testimonial-quote">
                      "As an architectural firm, visual aesthetics in our studio space are paramount. AirTech took great care with the piping routes and grille alignments, matching our modern industrial ceiling theme. Functional cooling paired with flawless aesthetic execution."
                    </p>
                  </div>

                  <div className="testimonial-client-meta">
                    <div className="testimonial-avatar-wrapper">
                      <div className="testimonial-client-avatar">AK</div>
                      <span className="testimonial-verified-badge" title="Verified Client">
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </span>
                    </div>
                    <div>
                      <div className="testimonial-client-name">Archana Kamath</div>
                      <div className="testimonial-client-role">Principal Architect</div>
                      <div className="testimonial-location-tag">
                        <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Nungambakkam, Chennai
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/*  Testimonial 04  */}
              <div className="col-lg-6">
                <div className="rich-testimonial-card h-100">
                  <div>
                    <div className="testimonial-card-header">
                      <span className="testimonial-category-badge">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Multi-Branch Facility
                      </span>
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="testimonial-quote-watermark" aria-hidden="true">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>

                    <div className="testimonial-rating-stars">
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    </div>

                    <p className="rich-testimonial-quote">
                      "AirTech manages the air conditioning systems across our three branch offices in Chennai. Their technicians arrive promptly for scheduled visits, maintain thorough service logs, and provide transparent billing for any parts replacement. Dealing with them is simple and professional."
                    </p>
                  </div>

                  <div className="testimonial-client-meta">
                    <div className="testimonial-avatar-wrapper">
                      <div className="testimonial-client-avatar">TV</div>
                      <span className="testimonial-verified-badge" title="Verified Client">
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </span>
                    </div>
                    <div>
                      <div className="testimonial-client-name">T. S. Vasan</div>
                      <div className="testimonial-client-role">Operations Manager</div>
                      <div className="testimonial-location-tag">
                        <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Mount Road, Chennai
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/*  Slide 03  */}
          <div className="carousel-item">
            <div className="row g-4">
              {/*  Testimonial 05  */}
              <div className="col-lg-6">
                <div className="rich-testimonial-card h-100">
                  <div>
                    <div className="testimonial-card-header">
                      <span className="testimonial-category-badge">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Bedroom Quiet Cooling
                      </span>
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="testimonial-quote-watermark" aria-hidden="true">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>

                    <div className="testimonial-rating-stars">
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    </div>

                    <p className="rich-testimonial-quote">
                      "We replaced an older AC in our bedroom because the outdoor unit's vibration was humming through the shared balcony wall all night. The Hitachi unit AirTech installed is remarkably quiet, and they mounted the outdoor unit on heavy rubber dampers. We can finally sleep through the night without that low hum."
                    </p>
                  </div>

                  <div className="testimonial-client-meta">
                    <div className="testimonial-avatar-wrapper">
                      <div className="testimonial-client-avatar">DS</div>
                      <span className="testimonial-verified-badge" title="Verified Client">
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </span>
                    </div>
                    <div>
                      <div className="testimonial-client-name">Deepak &amp; Shalini</div>
                      <div className="testimonial-client-role">Homeowners</div>
                      <div className="testimonial-location-tag">
                        <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        K.K. Nagar, Chennai
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/*  Testimonial 06  */}
              <div className="col-lg-6">
                <div className="rich-testimonial-card h-100">
                  <div>
                    <div className="testimonial-card-header">
                      <span className="testimonial-category-badge">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Leak Diagnosis &amp; Repair
                      </span>
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="testimonial-quote-watermark" aria-hidden="true">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>

                    <div className="testimonial-rating-stars">
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    </div>

                    <p className="rich-testimonial-quote">
                      "Our bedroom AC was dripping water onto the floor. AirTech came, found the issue right away, and fixed it in a single visit. It hasn't leaked since."
                    </p>
                  </div>

                  <div className="testimonial-client-meta">
                    <div className="testimonial-avatar-wrapper">
                      <div className="testimonial-client-avatar">KR</div>
                      <span className="testimonial-verified-badge" title="Verified Client">
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </span>
                    </div>
                    <div>
                      <div className="testimonial-client-name">Karthik &amp; Radhika</div>
                      <div className="testimonial-client-role">Homeowners</div>
                      <div className="testimonial-location-tag">
                        <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Anna Nagar, Chennai
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/*  Slide 04  */}
          <div className="carousel-item">
            <div className="row g-4">
              {/*  Testimonial 07  */}
              <div className="col-lg-6">
                <div className="rich-testimonial-card h-100">
                  <div>
                    <div className="testimonial-card-header">
                      <span className="testimonial-category-badge">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Honest Consultation
                      </span>
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="testimonial-quote-watermark" aria-hidden="true">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>

                    <div className="testimonial-rating-stars">
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    </div>

                    <p className="rich-testimonial-quote">
                      "We were ready to buy a much bigger, more expensive AC because our bedroom gets very hot in the afternoon. Mr. Kumar told us honestly that we didn't need it and suggested a smaller model that would do the job just as well. It cools great and saved us money upfront."
                    </p>
                  </div>

                  <div className="testimonial-client-meta">
                    <div className="testimonial-avatar-wrapper">
                      <div className="testimonial-client-avatar">AM</div>
                      <span className="testimonial-verified-badge" title="Verified Client">
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </span>
                    </div>
                    <div>
                      <div className="testimonial-client-name">Arunachalam &amp; Meenakshi</div>
                      <div className="testimonial-client-role">Homeowners</div>
                      <div className="testimonial-location-tag">
                        <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Anna Nagar West, Chennai
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/*  Testimonial 08  */}
              <div className="col-lg-6">
                <div className="rich-testimonial-card h-100">
                  <div>
                    <div className="testimonial-card-header">
                      <span className="testimonial-category-badge">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Family Residence
                      </span>
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" className="testimonial-quote-watermark" aria-hidden="true">
                        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                      </svg>
                    </div>

                    <div className="testimonial-rating-stars">
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      <svg width="15" height="15" viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                    </div>

                    <p className="rich-testimonial-quote">
                      "I live in Bangalore, so I needed someone trustworthy to service the ACs at my parents' house in Chennai. AirTech arrived on time, treated my parents with great respect, and did a thorough job without overcharging. That kind of peace of mind is rare."
                    </p>
                  </div>

                  <div className="testimonial-client-meta">
                    <div className="testimonial-avatar-wrapper">
                      <div className="testimonial-client-avatar">RS</div>
                      <span className="testimonial-verified-badge" title="Verified Client">
                        <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </span>
                    </div>
                    <div>
                      <div className="testimonial-client-name">Revathi Subramanian</div>
                      <div className="testimonial-client-role">Homeowner</div>
                      <div className="testimonial-location-tag">
                        <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Mylapore, Chennai
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/*  Carousel Indicators  */}
        <div className="d-flex align-items-center justify-content-center mt-4 pt-3">
          <div className="carousel-indicators position-static m-0 gap-2">
            <button type="button" data-bs-target="#testimonialsCarousel" data-bs-slide-to="0" className="active"
              aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#testimonialsCarousel" data-bs-slide-to="1"
              aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#testimonialsCarousel" data-bs-slide-to="2"
              aria-label="Slide 3"></button>
            <button type="button" data-bs-target="#testimonialsCarousel" data-bs-slide-to="3"
              aria-label="Slide 4"></button>
          </div>
        </div>

        {/* Share Experience Callout */}
        <div className="testimonial-share-box mt-5 p-4 rounded-4" data-aos="fade-up">
          <div className="row align-items-center justify-content-between g-3 text-center text-md-start">
            <div className="col-md-7">
              <div className="d-flex align-items-center justify-content-center justify-content-md-start gap-2 mb-1">
                <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="text-success flex-shrink-0">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
                <span className="fw-bold text-dark fs-6">Want to share your feedback?</span>
              </div>
              <p className="text-secondary small mb-0">
                We’d love to hear from you.
              </p>
            </div>
            <div className="col-md-5 text-center text-md-end">
              <a
                href="mailto:airtech.admin@gmail.com?subject=Client%20Experience%20%2F%20Testimonial"
                className="btn btn-dark btn-sm rounded-pill px-3 py-2 fw-semibold d-inline-flex align-items-center gap-2"
                style={{ backgroundColor: 'var(--airtech-charcoal)', borderColor: 'var(--airtech-charcoal)' }}
              >
                <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>Email Us at airtech.admin@gmail.com</span>
              </a>
              <div className="text-muted mt-1" style={{ fontSize: '0.74rem' }}>Subject: Client Experience / Testimonial</div>
            </div>
          </div>
        </div>

      </div>

    </div>
  </section>

  {/*  ======================================================================
       SECTION 07 — FREQUENTLY ASKED QUESTIONS
       ======================================================================  */}
  <section className="section-padding" id="faq" style={{"backgroundColor":"#F8FAFA"}}>
    <div className="container-xl">

      <div className="text-center mb-5" data-aos="fade-up">
        <h2 className="display-6 fw-bold mb-3" style={{"color":"var(--airtech-charcoal)"}}>Frequently Asked Questions</h2>
        <p className="text-secondary lead fs-6 mx-auto mb-0" style={{"maxWidth":"650px"}}>
          Direct answers on our Hitachi dealership, sizing guidance, installation standards, and maintenance across Chennai.
        </p>
      </div>

      <div className="faq-list-container mx-auto" style={{"maxWidth":"880px"}}>

        {/*  Split AC Unit 01  */}
        <div className="split-ac-unit is-open" data-aos="fade-up" data-aos-delay="50">
          <div className="ac-chassis" onClick={(e) => toggleSplitAc(e.currentTarget)}>
            <div className="ac-top-grille" aria-hidden="true">
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span>
            </div>
            <div className="ac-front-panel">
              <div className="ac-title-group">
                <div className="ac-badge-strip">
                  <span className="ac-brand-text">Hitachi Inverter High-Wall Unit</span>
                </div>
                <h3 className="ac-question-heading">How many years has AirTech been in business in Chennai?</h3>
              </div>
              <div className="ac-console-cluster">
                <div className="ac-led-indicators">
                  <span className="ac-led-dot power-led" title="Power"></span>
                  <span className="ac-led-dot timer-led" title="Cooling Active"></span>
                </div>
                <div className="ac-led-temp"><span className="temp-val">24</span><span className="temp-unit">°C</span></div>
                <div className="ac-ir-eye" title="Infrared Receiver"></div>
              </div>
            </div>
            <div className="ac-chrome-stripe" aria-hidden="true"></div>
            <div className="ac-discharge-vent">
              <div className="ac-motorized-louver">
                <span className="louver-handle-tab"></span>
              </div>
            </div>
          </div>
          <div className="ac-airflow-drawer">
            <div className="ac-cool-breeze-glow" aria-hidden="true"></div>
            <div className="ac-airflow-content">
              AirTech was founded in Chennai in <strong>2003</strong> as Airtech Services, and officially partnered with <strong>Hitachi as an Authorized Dealer in 2004</strong>. Over the past two decades, we have been a key contributor to Tamil Nadu's HVAC development, delivering precision cooling solutions across luxury villas, apartments, and commercial projects under the direct engineering leadership of our founder, P.V. Kumar.
            </div>
          </div>
        </div>

        {/*  Split AC Unit 02  */}
        <div className="split-ac-unit" data-aos="fade-up" data-aos-delay="100">
          <div className="ac-chassis" onClick={(e) => toggleSplitAc(e.currentTarget)}>
            <div className="ac-top-grille" aria-hidden="true">
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span>
            </div>
            <div className="ac-front-panel">
              <div className="ac-title-group">
                <div className="ac-badge-strip">
                  <span className="ac-brand-text">Hitachi Inverter High-Wall Unit</span>
                </div>
                <h3 className="ac-question-heading">Which areas in Chennai do you service for sales and installation?</h3>
              </div>
              <div className="ac-console-cluster">
                <div className="ac-led-indicators">
                  <span className="ac-led-dot power-led" title="Power"></span>
                  <span className="ac-led-dot timer-led" title="Cooling Active"></span>
                </div>
                <div className="ac-led-temp"><span className="temp-val">--</span><span className="temp-unit">°C</span></div>
                <div className="ac-ir-eye" title="Infrared Receiver"></div>
              </div>
            </div>
            <div className="ac-chrome-stripe" aria-hidden="true"></div>
            <div className="ac-discharge-vent">
              <div className="ac-motorized-louver">
                <span className="louver-handle-tab"></span>
              </div>
            </div>
          </div>
          <div className="ac-airflow-drawer">
            <div className="ac-cool-breeze-glow" aria-hidden="true"></div>
            <div className="ac-airflow-content">
              We handle projects across all major Chennai regions, including <strong>ECR, OMR, Adyar, Besant Nagar, Poes Garden, Boat Club, Anna Nagar, T. Nagar, Alwarpet, Nungambakkam, Velachery, Guindy, and surrounding suburban areas</strong>. Our engineers visit your site directly to evaluate your layout.
            </div>
          </div>
        </div>

        {/*  Split AC Unit 03  */}
        <div className="split-ac-unit" data-aos="fade-up" data-aos-delay="150">
          <div className="ac-chassis" onClick={(e) => toggleSplitAc(e.currentTarget)}>
            <div className="ac-top-grille" aria-hidden="true">
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span>
            </div>
            <div className="ac-front-panel">
              <div className="ac-title-group">
                <div className="ac-badge-strip">
                  <span className="ac-brand-text">Hitachi Inverter High-Wall Unit</span>
                </div>
                <h3 className="ac-question-heading">How do I determine the right AC tonnage for my room?</h3>
              </div>
              <div className="ac-console-cluster">
                <div className="ac-led-indicators">
                  <span className="ac-led-dot power-led" title="Power"></span>
                  <span className="ac-led-dot timer-led" title="Cooling Active"></span>
                </div>
                <div className="ac-led-temp"><span className="temp-val">--</span><span className="temp-unit">°C</span></div>
                <div className="ac-ir-eye" title="Infrared Receiver"></div>
              </div>
            </div>
            <div className="ac-chrome-stripe" aria-hidden="true"></div>
            <div className="ac-discharge-vent">
              <div className="ac-motorized-louver">
                <span className="louver-handle-tab"></span>
              </div>
            </div>
          </div>
          <div className="ac-airflow-drawer">
            <div className="ac-cool-breeze-glow" aria-hidden="true"></div>
            <div className="ac-airflow-content">
              As a general rule of thumb:
              <ul className="mt-2 mb-2 ps-3">
                <li><strong>Up to 120 sq. ft:</strong> 1.0 Ton Inverter AC</li>
                <li><strong>120 to 180 sq. ft:</strong> 1.5 Ton Inverter AC</li>
                <li><strong>180 to 260 sq. ft:</strong> 2.0 Ton Inverter AC</li>
              </ul>
              Rooms with direct west-facing afternoon sun, top-floor terrace ceilings, or large glass windows absorb more thermal load. Our engineers calculate your room's specific volume and heat gain before quoting so you never overpay for electricity.
            </div>
          </div>
        </div>

        {/*  Split AC Unit 04  */}
        <div className="split-ac-unit" data-aos="fade-up" data-aos-delay="200">
          <div className="ac-chassis" onClick={(e) => toggleSplitAc(e.currentTarget)}>
            <div className="ac-top-grille" aria-hidden="true">
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span>
            </div>
            <div className="ac-front-panel">
              <div className="ac-title-group">
                <div className="ac-badge-strip">
                  <span className="ac-brand-text">Hitachi Inverter High-Wall Unit</span>
                </div>
                <h3 className="ac-question-heading">Are your air conditioners genuine Hitachi with official warranty?</h3>
              </div>
              <div className="ac-console-cluster">
                <div className="ac-led-indicators">
                  <span className="ac-led-dot power-led" title="Power"></span>
                  <span className="ac-led-dot timer-led" title="Cooling Active"></span>
                </div>
                <div className="ac-led-temp"><span className="temp-val">--</span><span className="temp-unit">°C</span></div>
                <div className="ac-ir-eye" title="Infrared Receiver"></div>
              </div>
            </div>
            <div className="ac-chrome-stripe" aria-hidden="true"></div>
            <div className="ac-discharge-vent">
              <div className="ac-motorized-louver">
                <span className="louver-handle-tab"></span>
              </div>
            </div>
          </div>
          <div className="ac-airflow-drawer">
            <div className="ac-cool-breeze-glow" aria-hidden="true"></div>
            <div className="ac-airflow-content">
              Yes, 100%. Because AirTech is an authentic OEM Hitachi dealer, all units arrive directly from Hitachi's factory in sealed packaging. Each unit's serial number is officially registered for complete manufacturer warranty coverage, including compressor and PCB protection.
            </div>
          </div>
        </div>

        {/*  Split AC Unit 05  */}
        <div className="split-ac-unit" data-aos="fade-up" data-aos-delay="250">
          <div className="ac-chassis" onClick={(e) => toggleSplitAc(e.currentTarget)}>
            <div className="ac-top-grille" aria-hidden="true">
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span>
            </div>
            <div className="ac-front-panel">
              <div className="ac-title-group">
                <div className="ac-badge-strip">
                  <span className="ac-brand-text">Hitachi Inverter High-Wall Unit</span>
                </div>
                <h3 className="ac-question-heading">How do you protect outdoor AC units from Chennai's coastal corrosion?</h3>
              </div>
              <div className="ac-console-cluster">
                <div className="ac-led-indicators">
                  <span className="ac-led-dot power-led" title="Power"></span>
                  <span className="ac-led-dot timer-led" title="Cooling Active"></span>
                </div>
                <div className="ac-led-temp"><span className="temp-val">--</span><span className="temp-unit">°C</span></div>
                <div className="ac-ir-eye" title="Infrared Receiver"></div>
              </div>
            </div>
            <div className="ac-chrome-stripe" aria-hidden="true"></div>
            <div className="ac-discharge-vent">
              <div className="ac-motorized-louver">
                <span className="louver-handle-tab"></span>
              </div>
            </div>
          </div>
          <div className="ac-airflow-drawer">
            <div className="ac-cool-breeze-glow" aria-hidden="true"></div>
            <div className="ac-airflow-content">
              Chennai's coastal belt carries salt humidity that quickly corrodes ordinary condensers. We install Hitachi systems with factory <strong>anti-corrosive hydrophilic fin coatings</strong>, utilize heavy-gauge copper lines with UV-treated insulation, and mount condensers on elevated heavy-duty brackets to prevent water pooling.
            </div>
          </div>
        </div>

        {/*  Split AC Unit 06  */}
        <div className="split-ac-unit" data-aos="fade-up" data-aos-delay="300">
          <div className="ac-chassis" onClick={(e) => toggleSplitAc(e.currentTarget)}>
            <div className="ac-top-grille" aria-hidden="true">
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span>
            </div>
            <div className="ac-front-panel">
              <div className="ac-title-group">
                <div className="ac-badge-strip">
                  <span className="ac-brand-text">Hitachi Inverter High-Wall Unit</span>
                </div>
                <h3 className="ac-question-heading">Do you provide maintenance and Annual Maintenance Contracts (AMC)?</h3>
              </div>
              <div className="ac-console-cluster">
                <div className="ac-led-indicators">
                  <span className="ac-led-dot power-led" title="Power"></span>
                  <span className="ac-led-dot timer-led" title="Cooling Active"></span>
                </div>
                <div className="ac-led-temp"><span className="temp-val">--</span><span className="temp-unit">°C</span></div>
                <div className="ac-ir-eye" title="Infrared Receiver"></div>
              </div>
            </div>
            <div className="ac-chrome-stripe" aria-hidden="true"></div>
            <div className="ac-discharge-vent">
              <div className="ac-motorized-louver">
                <span className="louver-handle-tab"></span>
              </div>
            </div>
          </div>
          <div className="ac-airflow-drawer">
            <div className="ac-cool-breeze-glow" aria-hidden="true"></div>
            <div className="ac-airflow-content">
              Yes. We provide both Comprehensive and Non-Comprehensive AMCs for residences, villas, and commercial properties. Our service plans include scheduled chemical servicing, filter sterilization, refrigerant pressure checks, and priority breakdown attendance with 100% genuine Hitachi OEM spare parts.
            </div>
          </div>
        </div>

        {/*  Split AC Unit 07  */}
        <div className="split-ac-unit" data-aos="fade-up" data-aos-delay="350">
          <div className="ac-chassis" onClick={(e) => toggleSplitAc(e.currentTarget)}>
            <div className="ac-top-grille" aria-hidden="true">
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span><span className="grille-slat"></span><span className="grille-slat"></span>
              <span className="grille-slat"></span>
            </div>
            <div className="ac-front-panel">
              <div className="ac-title-group">
                <div className="ac-badge-strip">
                  <span className="ac-brand-text">Hitachi Inverter High-Wall Unit</span>
                </div>
                <h3 className="ac-question-heading">How do I request a site inspection or get a quote?</h3>
              </div>
              <div className="ac-console-cluster">
                <div className="ac-led-indicators">
                  <span className="ac-led-dot power-led" title="Power"></span>
                  <span className="ac-led-dot timer-led" title="Cooling Active"></span>
                </div>
                <div className="ac-led-temp"><span className="temp-val">--</span><span className="temp-unit">°C</span></div>
                <div className="ac-ir-eye" title="Infrared Receiver"></div>
              </div>
            </div>
            <div className="ac-chrome-stripe" aria-hidden="true"></div>
            <div className="ac-discharge-vent">
              <div className="ac-motorized-louver">
                <span className="louver-handle-tab"></span>
              </div>
            </div>
          </div>
          <div className="ac-airflow-drawer">
            <div className="ac-cool-breeze-glow" aria-hidden="true"></div>
            <div className="ac-airflow-content">
              You can call our Chennai office directly at <strong>+91 98418 06967</strong> / <strong>+91 98412 53976</strong>, message us on <a href="https://wa.me/919841806967" target="_blank" rel="noopener" className="text-decoration-none fw-bold" style={{"color":"var(--airtech-turquoise)"}}>WhatsApp</a>, or send a request through our <a href="#contact" className="text-decoration-none fw-bold" style={{"color":"var(--airtech-turquoise)"}}>Contact form below</a>. Our engineering team will review your space and provide an honest, itemized quotation.
            </div>
          </div>
        </div>

      </div>

    </div>
  </section>

  {/*  ======================================================================
       SECTION 08 — CONTACT AND ENQUIRY
       ======================================================================  */}
  <section className="section-padding bg-white" id="contact">
    <div className="container-xl">

      <div className="text-center mb-5" data-aos="fade-up">
        <div className="text-uppercase fw-bold small text-info mb-2"
          style={{"color":"var(--airtech-deep-teal) !important","letterSpacing":"0.1em"}}>Initiate Consultation</div>
        <h2 className="display-6 fw-bold mb-3">Connect with Our Air-Conditioning Specialists.</h2>
        <p className="text-secondary mx-auto" style={{"maxWidth":"680px"}}>
          Whether you are evaluating a new residential installation, planning commercial VRF infrastructure, or seeking
          dependable AMC maintenance in Chennai, we are here to assist.
        </p>
      </div>

      <div className="row g-5 align-items-start">

        {/*  Contact Information Column  */}
        <div className="col-lg-5" data-aos="fade-right">
          <h3 className="h4 fw-bold mb-3">Headquarters & Service Hub</h3>
          <p className="text-secondary mb-4">
            Reach out via phone, email, or our interactive consultation form. Our engineering supervisors respond
            swiftly to all inquiries across Chennai and surrounding industrial corridors.
          </p>

          <div className="d-flex flex-column gap-3 mb-4">
            <div className="contact-info-block">
              <div className="contact-icon-box">
                <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <div className="small fw-bold text-secondary text-uppercase">Contact</div>
                <div className="fw-bold d-flex flex-wrap align-items-center gap-2">
                  <a href="tel:+919841806967" className="text-dark">+91 98418 06967</a>
                  <span className="text-muted">/</span>
                  <a href="tel:+919841253976" className="text-dark">+91 98412 53976</a>
                </div>
              </div>
            </div>

            {/*  Dedicated WhatsApp Direct Card  */}
            <div className="contact-info-block">
              <div className="contact-icon-box">
                <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
              </div>
              <div>
                <div className="small fw-bold text-secondary text-uppercase">WhatsApp</div>
                <div className="fw-bold"><a href="https://wa.me/919841806967" target="_blank" rel="noopener" className="text-dark">+91 98418 06967</a></div>
              </div>
            </div>

            <div className="contact-info-block">
              <div className="contact-icon-box">
                <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <div className="small fw-bold text-secondary text-uppercase">Email</div>
                <div className="fw-bold"><a href="mailto:airtech.admin@gmail.com"
                    className="text-dark">airtech.admin@gmail.com</a></div>
              </div>
            </div>

            <div className="contact-info-block">
              <div className="contact-icon-box">
                <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <div className="small fw-bold text-secondary text-uppercase">Address</div>
                <div className="fw-bold text-dark"><a href="https://www.google.com/maps/place/AirTech+Hitachi/@13.0480192,80.1752344,862m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3a52613683e8acc3:0xcd4bef41d8e051ac!8m2!3d13.0480192!4d80.1778093!16s%2Fg%2F1tdg1m__" target="_blank" rel="noopener noreferrer" className="text-dark text-decoration-none">17A, 2nd Street, Muralikrishna Nagar, Valasaravakkam, Chennai 600087</a></div>
                <div className="mt-1"><a href="https://www.google.com/maps/place/AirTech+Hitachi/@13.0480192,80.1752344,862m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3a52613683e8acc3:0xcd4bef41d8e051ac!8m2!3d13.0480192!4d80.1778093!16s%2Fg%2F1tdg1m__" target="_blank" rel="noopener noreferrer" className="small text-success fw-semibold text-decoration-none">View on Google Maps ↗</a></div>
              </div>
            </div>
          </div>
        </div>

        {/*  Enquiry Form Column  */}
        <div className="col-lg-7" data-aos="fade-left">
          <div className="enquiry-card-wrap">
            <h3 className="h4 fw-bold mb-2">Request an Engineering Consultation</h3>
            <p className="text-secondary small mb-4">Fill in the specifications below and our technical desk will get back
              to you within 2 business hours.</p>

            <div id="formAlert" className="alert d-none" role="alert"></div>

            <form id="enquiryForm" noValidate>
              <div className="row g-3 mb-3">
                <div className="col-sm-6">
                  <label htmlFor="fullName" className="form-label small fw-bold">Full Name <span
                      className="text-danger">*</span></label>
                  <input type="text" className="form-control" id="fullName" placeholder="e.g. Karthik Sundaram" required />
                  <div className="invalid-feedback"></div>
                </div>

                <div className="col-sm-6">
                  <label htmlFor="phoneNumber" className="form-label small fw-bold">Phone Number <span
                      className="text-danger">*</span></label>
                  <input type="tel" className="form-control" id="phoneNumber" placeholder="10-digit mobile number" required />
                  <div className="invalid-feedback"></div>
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-sm-6">
                  <label htmlFor="emailAddress" className="form-label small fw-bold">Email Address <span
                      className="text-danger">*</span></label>
                  <input type="email" className="form-control" id="emailAddress" placeholder="e.g. name@domain.com"
                    required />
                  <div className="invalid-feedback"></div>
                </div>

                <div className="col-sm-6">
                  <label htmlFor="serviceRequired" className="form-label small fw-bold">Service Required <span
                      className="text-danger">*</span></label>
                  <select className="form-select" id="serviceRequired" required defaultValue="">
                    <option value="" disabled>Select cooling service...</option>
                    <option value="Residential Split / Inverter AC">Residential Split / Inverter AC</option>
                    <option value="Residential Villa Multi-Split / Concealed">Residential Villa Multi-Split / Concealed
                    </option>
                    <option value="Commercial VRF / VRV System">Commercial VRF / VRV Central HVAC</option>
                    <option value="Commercial Ducted / Cassette Units">Commercial Ducted / Cassette Units</option>
                    <option value="AC Installation & Precision Piping">AC Installation & Precision Piping</option>
                    <option value="Annual Maintenance Contract (AMC)">Annual Maintenance Contract (AMC)</option>
                    <option value="Emergency Repair / Servicing">Emergency Repair / Servicing</option>
                    <option value="Other Consultation">Other Engineering Enquiry</option>
                  </select>
                  <div className="invalid-feedback"></div>
                </div>
              </div>

              <div className="mb-4">
                <label htmlFor="enquiryMessage" className="form-label small fw-bold">Message / Project Requirements <span
                    className="text-danger">*</span></label>
                <textarea className="form-control" id="enquiryMessage" rows={4}
                  placeholder="Please mention the floor area, number of rooms/tonnage requirement, or specific service needed..."
                  required></textarea>
                <div className="invalid-feedback"></div>
              </div>

              <button type="submit" className="btn btn-primary-custom w-100 py-3">
                <span>Submit Consultation Request</span>
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  </section>

  {/*  ======================================================================
       SECTION 08 — CORPORATE FOOTER
       ======================================================================  */}
  
    </main>
  );
}
