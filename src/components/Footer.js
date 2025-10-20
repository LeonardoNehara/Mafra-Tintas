import React from "react";

const Footer = () => {
    return (
        <>
            {/* Footer Start */}
            <div className="container-fluid bg-dark footer py-5 wow fadeIn" data-wow-delay="0.1s">
                <div className="container py-5">
                    <div className="row g-5">
                        <div className="col-lg-3 col-md-6">
                            <h5 className="text-uppercase text-light mb-4">Nossa Loja</h5>
                            <p className="mb-2">
                                <i className="fa fa-map-marker-alt text-primary me-3"></i>
                                Rua Maringá, 2200, Ivaté - PR
                            </p>
                            <p className="mb-2">
                                <i className="fa fa-phone-alt text-primary me-3"></i>
                                44 9 98827-3599
                            </p>
                            <p className="mb-2">
                                <i className="fa fa-envelope text-primary me-3"></i>
                                mafratintas01@gmail.com
                            </p>
                            <div className="d-flex pt-3">
                                <a
                                    className="btn btn-square btn-light me-2"
                                    href="https://www.instagram.com/tintasmafraivate/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <i className="fab fa-instagram"></i>
                                </a>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <h5 className="text-uppercase text-light mb-4">Links rápidos</h5>
                            <a className="btn btn-link" href="/">Inicio</a>
                            <a className="btn btn-link" href="/about">Sobre</a>
                            <a className="btn btn-link" href="/contact">Contato</a>
                        </div>
                        <div className="col-lg-3 col-md-6">
                            <h5 className="text-uppercase text-light mb-4">Horário de Funcionamento</h5>
                            <p className="text-uppercase mb-0">Segunda a Sexta</p>
                            <p>08:00 - 18:00</p>
                            <p className="text-uppercase mb-0">Sábado</p>
                            <p>08:00 - 13:00</p>
                            <p className="text-uppercase mb-0">Domingo</p>
                            <p>Fechado</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* Footer End */}

            {/* Copyright Start */}
            <div className="container-fluid text-body copyright py-4">
                <div className="container">
                    <div className="row">
                        <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
                            &copy; <a className="fw-semi-bold" href="/">Mafra Tintas</a>, All Right Reserved.
                        </div>
                        <div className="col-md-6 text-center text-md-end">
                            Desenvolvido por <a className="fw-semi-bold" href="https://leonardonehara.com/" target="_blank" rel="noopener noreferrer">Leonardo Nehara</a>
                        </div>
                    </div>
                </div>
            </div>
            {/* Copyright End */}
        </>
    );
};

export default Footer;
