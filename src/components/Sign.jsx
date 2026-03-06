import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.jpg';



function Sign() {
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
    

    
  
         





<div class="signup-wrapper">

<div class="signup-card">

<h2>Signup DIGITALNEST</h2>

<form>

<div class="input-group">
<i class="ri-user-line"></i>
<input type="text" placeholder="Full Name" required/>
</div>

<div class="input-group">
<i class="ri-mail-line"></i>
<input type="email" placeholder="Email Address" required/>
</div>

<div class="input-group">
<i class="ri-lock-line"></i>
<input type="password" placeholder="Password" required/>
</div>

<div class="input-group">
<i class="ri-lock-password-line"></i>
<input type="password" placeholder="Confirm Password" required/>
</div>

<button type="submit">Sign Up</button>

</form>

<p class="login-link">
Already have an account? <a href="login.html">Login</a>
</p>

</div>

</div>

    
        
    

    
      
      
      

      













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

export default Sign;
