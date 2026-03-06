import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.jpg';

import image2 from '../assets/images/m2.avif';
import image3 from '../assets/images/m1.jpg';
import image4 from '../assets/images/m3.jpg';
import image5 from '../assets/images/v1.avif';
import image6 from '../assets/images/v2.avif';



function About() {
  return (
    <>
    
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'blue'}}
      >
        <div className="container-fluid">
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              style={{ width: '45px', height: '45px', borderRadius: '10px' }}
            />
          DIGITALNEST
          </Link>

          <button
            className="navbar-toggler bg-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-1">
                <Link to="/" className="nav-link text-white">Home</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/products" className="nav-link text-white">Products</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/about" className="nav-link text-white">About Us</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/contact" className="nav-link text-white">Contact Us</Link>
              </li>
            
          
        

      

      {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        
        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
      

      
      
      <br></br>    
    

    
  
    
    <h2>About Our DIGITALNEST</h2>
        <p>Providing high-quality digital products for students, designers, and creators.</p>

    
   
    

    
    <section class="mission-vision-section">
        <div class="container">
            <div class="mission-card">
                <h2>Our Mission</h2>
                <p>To provide instant access to premium digital resources that help users learn, create, and succeed efficiently.</p>
                <img src={image5} alt="Mission Image"/>
            </div>

            <div class="vision-card">
                <h2>Our Vision</h2>
                <p>To become the leading digital marketplace known for quality, reliability, and innovation in digital downloads.</p>
                <img src={image6} alt="Vision Image"/>
            </div>
        </div>
    </section>

    


<section id="why">
        <h2>Why Choose Us?</h2>
        <div class="features">
            <div class="feature-card">⚡ Instant Downloads</div>
            <div class="feature-card">💎 High Quality Files</div>
            <div class="feature-card">🌐 Accessible Anywhere</div>
            <div class="feature-card">💰 Affordable Prices</div>
        </div>
    </section>







    <section class="section team">
        <h2>Meet Our Team</h2>
        <div class="team-grid">
            <div class="team-card">
                <img src={image2} alt="Team Member"/>
                <h3>Priya C</h3>
                <p>Founder & Developer</p>
            </div>
            <div class="team-card">
                <img src={image3} alt="Team Member"/>
                <h3>Arjun K</h3>
                <p>Designer</p>
            </div>
            <div class="team-card">
                <img src={image4} alt="Team Member"/>
                <h3>Kavya S</h3>
                <p>Marketing</p>
            </div>
        </div>
    </section>

    
    
    

    
          

      



<br></br>
     


<footer class="site-footer">
    <div class="footer-container">
        
        <div class="footer-about">
            <h3> DigitalNest </h3>
            <p>Providing high-quality digital resources for creators, students, and designers worldwide.</p>
        </div>

        
        <div class="footer-links">
            <h4>Quick Links</h4>
            <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="products.html">Products</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="contact.html">Contact</a></li>
            </ul>
        </div>

        
        <div class="footer-social">
            <h4>Follow Us</h4>
            <div class="social-icons">
                <a href="#"><i class="ri-facebook-circle-line"></i></a>
                <a href="#"><i class="ri-instagram-line"></i></a>
                <a href="#"><i class="ri-twitter-line"></i></a>
                <a href="#"><i class="ri-linkedin-line"></i></a>
            </div>
        </div>
    </div>

    <div class="footer-bottom">
        <p>© 2026 My Digital Download Shop | Made with ❤️</p>
    </div>
</footer>











        
        


</>

  );
}

export default About;
