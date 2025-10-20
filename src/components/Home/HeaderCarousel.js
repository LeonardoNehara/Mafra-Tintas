import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import img1 from '../../assets/images/carousel-1.jpg';
import img2 from '../../assets/images/carousel-2.jpg';
import img3 from '../../assets/images/carousel-3.jpg';

const HeaderCarousel = () => {
    return (
        <div className="container-fluid p-0  wow fadeIn" data-wow-delay="0.1s">
            <div id="header-carousel" className="carousel slide" data-bs-ride="carousel">
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#header-carousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1">
                        <img className="img-fluid" src={img1} alt="Slide 1" />
                    </button>
                    <button type="button" data-bs-target="#header-carousel" data-bs-slide-to="1" aria-label="Slide 2">
                        <img className="img-fluid" src={img2} alt="Slide 2" />
                    </button>
                    <button type="button" data-bs-target="#header-carousel" data-bs-slide-to="2" aria-label="Slide 3">
                        <img className="img-fluid" src={img3} alt="Slide 3" />
                    </button>
                </div>
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img className="w-100" src={img1} alt="Slide 1" />
                        <div className="carousel-caption">
                            <h1 className="display-1 text-uppercase text-white mb-4 animated zoomIn">Transformamos ambientes.</h1>
                            <a href="/contact" className="btn btn-primary py-3 px-4">Ver mais</a>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img className="w-100" src={img2} alt="Slide 2" />
                        <div className="carousel-caption">
                            <h1 className="display-1 text-uppercase text-white mb-4 animated zoomIn">Cores que impressionam.</h1>
                            <a href="#" className="btn btn-primary py-3 px-4">Ver mais</a>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img className="w-100" src={img3} alt="Slide 3" />
                        <div className="carousel-caption">
                            <h1 className="display-1 text-uppercase text-white mb-4 animated zoomIn">Excelência em cada detalhe.</h1>
                            <a href="#" className="btn btn-primary py-3 px-4">Ver mais</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default HeaderCarousel;
