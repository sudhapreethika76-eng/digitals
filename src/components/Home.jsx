import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.jpg';
import image1 from '../assets/images/c1.avif';



function Home() {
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
    

    <section
  className="text-center text-white d-flex align-items-center justify-content-center"
  style={{
    backgroundImage: `url(${image1})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '90vh',
    position: 'relative',
  }}
>
  {/* Overlay */}
  <div
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0,0,0,0.5)', // semi-transparent black
      zIndex: 1,
    }}
  ></div>

  {/* Text Content */}
  <div style={{ position: 'relative', zIndex: 2 }}>
    <h4 style={{ color: '#fff', fontWeight: 'bold', fontSize: '2.5rem' }}>
      Digital Products Instantly
    </h4>
    <p style={{ color: '#fff', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
     Templates, eBooks, UI Kits, Icons and more
    </p>
    <Link
      to="/products"
      className="btn btn-light btn-lg rounded-pill px-4"
      style={{ fontWeight: 'bold' }}
    >
      Browse Products
    </Link>
  </div>
</section>

    <h2 className="mt-4">Featured Products</h2>
    
    <section id="products">
        
        <div class="product-grid">
            <div class="product-card">
                <h3>PDF Programming Book</h3>
                <p>Learn coding easily with this beginner-friendly book.</p>
                <a href="#" class="btn">Download</a>
            </div>
            <div class="product-card">
                <h3>Resume Template</h3>
                <p>Professional resume ready to use in minutes.</p>
                <a href="#" class="btn">Download</a>
            </div>
            <div class="product-card">
                <h3>Wallpaper Pack</h3>
                <p>Beautiful wallpapers for your phone or PC.</p>
                <a href="#" class="btn">Download</a>
            </div>
            <div class="product-card">
                <h3>Excel Study Sheet</h3>
                <p>Organize your studies with ready-made Excel sheets.</p>
                <a href="#" class="btn">Download</a>
            </div>
            <div class="product-card">
                <h3>Music Pack</h3>
                <p>Background music and sound effects for creators.</p>
                <a href="#" class="btn">Download</a>
            </div>
        </div>
    </section>

    
    

      {/* Categories */}
      <section className="categories">
        <h2>Popular Categories</h2>
        <div className="categoryGrid">

          <div className="categoryCard gradient1">
            <h3>Website Templates</h3>
            <p>Modern HTML & React templates</p>
          </div>

          <div className="categoryCard gradient2">
            <h3>Resume Templates</h3>
            <p>Professional CV designs</p>
          </div>

          <div className="categoryCard gradient3">
            <h3>E-Books</h3>
            <p>Programming & learning guides</p>
          </div>

          <div className="categoryCard gradient4">
            <h3>Design Assets</h3>
            <p>Icons, logos and graphics</p>
          </div>

        </div>
      </section>

      
      <section id="offers">
        <h2>🔥 Special Offers</h2>
        <div class="offer-grid">
            <div class="offer-card">
                <h3>50% Off PDF Books</h3>
                <p>Get your favorite ebooks at half the price today!</p>
                <a href="#" class="btn">Grab Now</a>
            </div>
            <div class="offer-card">
                <h3>Free Wallpapers</h3>
                <p>Download our beautiful wallpapers for free this week.</p>
                <a href="#" class="btn">Download Free</a>
            </div>
        </div>
    </section>


      
<section id="testimonials">
        <h2>What Our Customers Say</h2>
        <div class="testimonial-grid">
            <div class="testimonial-card">
                <p>"Amazing PDFs, saved me so much time!"</p>
                <strong>- Priya</strong>
            </div>
            <div class="testimonial-card">
                <p>"Beautiful wallpapers, very high quality!"</p>
                <strong>- Arjun</strong>
            </div>
            <div class="testimonial-card">
                <p>"Templates are easy to use and professional."</p>
                <strong>- Kavya</strong>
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

export default Home;
