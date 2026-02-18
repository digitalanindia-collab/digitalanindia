import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
export default function Project() {
      useEffect(() => {
      AOS.init({ duration: 1000 });
    }, []);
    return(
        <>
     <div className="py-5 bg-light">
            <div className="container py-5">
                <div className="row justify-content-center mb-5">
                    <div className="col-xl-7 col-lg-8 col-md-10 col-12">
                        <div className="text-center">
                            <h6 className="text-warning" data-aos="fade-up" data-aos-duration="700">FEATURED PROJECTS</h6>
                            <h1 className="fw-bolder pb-3 display-5 text-black" data-aos="fade-up" data-aos-duration="800">
                                Our
                                Case Studies</h1>
                            <p className="text-muted lead" data-aos="fade-up" data-aos-duration="900">Nullam condimentum leo
                                Explore our advertised highlighting impactful strategies and reckonable result.</p>
                        </div>
                    </div>
                </div>

                <div className="row g-4">
                    <div className="col-lg-4 col-12" data-aos="fade-right" data-aos-duration="700">
                        <div className="card text-bg-dark border-0 rounded-4 overflow-hidden projects h-100">
                            <img src="img/projects/project-1.jpg" className="card-img opacity-75" alt="project" />
                            <div className="card-img-overlay d-flex align-items-end p-4">
                                <div>
                                    <p className="card-text mb-2 opacity-0"><small>Marketing</small></p>
                                    <h5 className="card-title fw-bold">Customer focussed marketing</h5>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-12" data-aos="fade-left" data-aos-duration="800">
                        <div className="card text-bg-dark border-0 rounded-4 overflow-hidden projects h-100">
                            <img src="/img/projects/project-2.jpg" className="card-img opacity-75" alt="project" />
                            <div className="card-img-overlay d-flex align-items-end p-4">
                                <div>
                                    <p className="card-text mb-2 opacity-0"><small>UX/UI Design</small></p>
                                    <h5 className="card-title fw-bold">Beautiful interface design</h5>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-12" data-aos="fade-up" data-aos-duration="900">
                        <div className="card text-bg-dark border-0 rounded-4 overflow-hidden projects h-100">
                            <img src="/img/projects/project-3.jpg" className="card-img opacity-75" alt="project" />
                            <div className="card-img-overlay d-flex align-items-end p-4">
                                <div>
                                    <p className="card-text mb-2 opacity-0"><small>Marketing</small></p>
                                    <h5 className="card-title fw-bold">Planned digital marketing</h5>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-12" data-aos="fade-up" data-aos-duration="1000">
                        <div className="card text-bg-dark border-0 rounded-4 overflow-hidden projects h-100">
                            <img src="/img/projects/project-4.jpg" className="card-img opacity-75" alt="project" />
                            <div className="card-img-overlay d-flex align-items-end p-4">
                                <div>
                                    <p className="card-text mb-2 opacity-0"><small>Web Development</small></p>
                                    <h5 className="card-title fw-bold">Custom web development</h5>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-12">
                        <div className="card text-bg-dark border-0 rounded-4 overflow-hidden projects h-100"
                            data-aos="fade-up" data-aos-duration="1100">
                            <img src="/img/projects/project-5.jpg" className="card-img opacity-75" alt="project" />
                            <div className="card-img-overlay d-flex align-items-end p-4">
                                <div>
                                    <p className="card-text mb-2 opacity-0"><small>Brand Identity</small></p>
                                    <h5 className="card-title fw-bold">Unique brand identity</h5>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-12" data-aos="fade-up" data-aos-duration="1000">
                        <div className="card text-bg-dark border-0 rounded-4 overflow-hidden projects h-100"
                            data-aos="fade-up" data-aos-duration="1200">
                            <img src="/img/projects/project-6.jpg" className="card-img opacity-75" alt="project" /> 
                            <div className="card-img-overlay d-flex align-items-end p-4">
                                <div>
                                    <p className="card-text mb-2 opacity-0"><small>Content strategy</small></p>
                                    <h5 className="card-title fw-bold">Unique content</h5>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}