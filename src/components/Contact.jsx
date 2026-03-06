import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/c1.avif';



function Contact() {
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
    

    
  
         
<h3 className="mt-4"> Contact DIGITALNEST</h3>

    
    <section class="contact-main">
        <div class="contact-container">
        
            <div class="contact-info">
                <h3>Contact Information</h3>
                <p><i class="ri-mail-line"></i> Email: digitalnest@.com</p>
                <p><i class="ri-phone-line"></i> Phone: +91 9360814468</p>
                <p><i class="ri-map-pin-line"></i> Address: Salem, Tamil Nadu, India</p>

                <h4>Opening Hours</h4>
                <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
                <p>Sat: 10:00 AM - 4:00 PM</p>
                <p>Sun: Closed</p>

                <h4>Follow Us</h4>
                <div class="social-links">
                    <a href="#"><i class="ri-facebook-circle-line"></i></a>
                    <a href="#"><i class="ri-instagram-line"></i></a>
                    <a href="#"><i class="ri-twitter-line"></i></a>
                    <a href="#"><i class="ri-linkedin-line"></i></a>
                </div>
            </div>

            
            <div class="contact-form">
                <h3>Send Us a Message</h3>
                <form action="#" method="POST">
                    <input type="text" name="name" placeholder="Your Name" required/>
                    <input type="email" name="email" placeholder="Your Email" required/>
                    <textarea name="message" rows="6" placeholder="Your Message" required/>
                    <button type="submit">Send Message</button>
                </form>
            </div>
        </div>
    </section>

    <section class="faq-section">
    <h2>Frequently Asked Questions</h2>

    <div class="faq-card">
        <h3 class="faq-question">How do I download my product?</h3>
        <p class="faq-answer">After purchase, click the download link sent to your email or access it from your account dashboard.</p>
    </div>

    <div class="faq-card">
        <h3 class="faq-question">What file formats are available?</h3>
        <p class="faq-answer">All products are available in common digital formats like PDF, JPG, PNG, MP3, or ZIP.</p>
    </div>

    <div class="faq-card">
        <h3 class="faq-question">Can I get a refund?</h3>
        <p class="faq-answer">Refunds are only available if the file is corrupted or fails to download.</p>
    </div>
</section>
    
    <section class="cta-banner">
        <h2>Stay Connected</h2>
        <p>Subscribe to our newsletter for updates, new products, and exclusive offers.</p>
        <form class="cta-form">
            <input type="email" placeholder="Your Email"/>
           <Link
            to="/login"
            
          >
            Subscribe
          </Link> 
        </form>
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

export default Contact;
