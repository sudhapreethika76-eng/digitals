import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/c1.avif';



function Products() {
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
    

    <h2 className="mt-4">Our Digital Products</h2>
 
    <section id="products">
    
        <div class="product-grid">
            <div class="product-card card1">
                <h3>PDF Programming Book</h3>
                <p>Learn coding easily with this beginner-friendly book.</p>
                <a href="#" class="btn">Download</a>
            </div>
            <div class="product-card card2">
                <h3>Resume Template</h3>
                <p>Professional resume ready to use in minutes.</p>
                <a href="#" class="btn">Download</a>
            </div>
            <div class="product-card card3">
                <h3>Wallpaper Pack</h3>
                <p>Beautiful wallpapers for your phone or PC.</p>
                <a href="#" class="btn">Download</a>
            </div>
            <div class="product-card card4">
                <h3>Excel Study Sheet</h3>
                <p>Organize your studies with ready-made Excel sheets.</p>
                <a href="#" class="btn">Download</a>
            </div>
            <div class="product-card card5">
                <h3>Music Pack</h3>
                <p>Background music and sound effects for creators.</p>
                <a href="#" class="btn">Download</a>
            </div>
            <div class="product-card card6">
                <h3>Design Templates</h3>
                <p>Creative design templates for projects.</p>
                <a href="#" class="btn">Download</a>
            </div>
            <div class="product-card card7">
                <h3>Infographic Pack</h3>
                <p>High-quality infographics ready to use.</p>
                <a href="#" class="btn">Download</a>
            </div>
            <div class="product-card card8">
                <h3>Icons Set</h3>
                <p>Modern icons for websites and apps.</p>
                <a href="#" class="btn">Download</a>
            </div>
            <div class="product-card card9">
                <h3>Study Notes</h3>
                <p>Organized notes for students and exams.</p>
                <a href="#" class="btn">Download</a>
            </div>
            <div class="product-card card10">
                <h3>Photography Pack</h3>
                <p>High-quality photos for personal & commercial use.</p>
                <a href="#" class="btn">Download</a>
            </div>
            <div class="product-card card11">
                <h3>Video Templates</h3>
                <p>Templates for video editing and YouTube content.</p>
                <a href="#" class="btn">Download</a>
            </div>
            <div class="product-card card12">
                <h3>Fonts Pack</h3>
                <p>Unique fonts for graphic design projects.</p>
                <a href="#" class="btn">Download</a>
            </div>
            <div class="product-card card13">
                <h3>Social Media Kit</h3>
                <p>Ready-to-use templates for social media posts.</p>
                <a href="#" class="btn">Download</a>
            </div>
            <div class="product-card card14">
                <h3>Printable Planners</h3>
                <p>Organize your life with colorful planners.</p>
                <a href="#" class="btn">Download</a>
            </div>
            <div class="product-card card15">
                <h3>Mockup Pack</h3>
                <p>Showcase designs with professional mockups.</p>
                <a href="#" class="btn">Download</a>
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

export default Products;
