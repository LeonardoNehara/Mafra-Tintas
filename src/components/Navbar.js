import React from 'react';
import { Link } from 'react-router-dom'; // Se você estiver usando React Router

const Navbar = () => {
  return (
    <div className="container-fluid bg-white sticky-top wow fadeIn" data-wow-delay="0.1s">
      <div className="container">
        <nav className="navbar navbar-expand-lg bg-white navbar-light p-lg-0" >
          <Link to="/" className="navbar-brand d-lg-none">
            <h1 className="fw-bold m-0">Mafra Tintas</h1>
          </Link>
          <button
            type="button"
            className="navbar-toggler me-0"
            data-bs-toggle="collapse"
            data-bs-target="#navbarCollapse"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarCollapse">
            <div className="navbar-nav">
              <Link to="/" className="nav-item nav-link active">Inicio</Link>
              <Link to="/about" className="nav-item nav-link">Sobre</Link>
              {/* <Link to="/service" className="nav-item nav-link">Produtos</Link>
              <div className="nav-item dropdown">
                <a href="#" className="nav-link dropdown-toggle" data-bs-toggle="dropdown">Pages</a>
                <div className="dropdown-menu bg-light rounded-0 rounded-bottom m-0">
                  <Link to="/feature" className="dropdown-item">Features</Link>
                  <Link to="/team" className="dropdown-item">Our Team</Link>
                  <Link to="/testimonial" className="dropdown-item">Testimonial</Link>
                  <Link to="/appoinment" className="dropdown-item">Appoinment</Link>
                  <Link to="/404" className="dropdown-item">404 Page</Link>
                </div>
              </div> */}
              <Link to="/contact" className="nav-item nav-link">Contatos</Link>
            </div>
            <div className="ms-auto d-none d-lg-block">
              <a href="https://wa.me/5544999491158?text=Oi!%20Vi%20o%20site%20e%20tenho%20interesse%20em%20saber%20mais%20sobre%20os%20produtos." className="btn btn-primary py-2 px-3">Fale Conosco</a>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;
