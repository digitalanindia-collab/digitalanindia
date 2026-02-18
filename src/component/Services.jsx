import { Link } from "react-router-dom"
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
export default function Services() {
      useEffect(() => {
      AOS.init({ duration: 1000 });
    }, []);
    return(
        <>
          <div className="py-5 bg-warning">
            <div className="container py-5">
                <div className="row align-items-center g-4">
                    <div className="col-lg-6 col-12">
                        <h6 className="text-white-50" data-aos="fade-right" data-aos-duration="700">OUR SERVICES</h6>
                        <h1 className="fw-bolder display-2 py-2 text-white" data-aos="fade-right" data-aos-duration="800">We
                            Create Best Digital Products</h1>
                        <p className="text-white-50 lead" data-aos="fade-right" data-aos-duration="800">
                            Our expertise is in SEO optimization,technical audits, web development and designing to enhance your online visibility,traffic, performace and long term or shorm digital growthx.
                        </p>
                        <Link to="/" className="btn btn-light btn-lg mt-4" data-aos="fade-right"
                            data-aos-duration="900">Explore
                            More</Link>
                    </div>
                    <div className="col-lg-6 col-12">
                        <div className="row g-4 g">
                            <div className="col-lg-6 col-12">
                                <div className="bg-white rounded-4 shadow p-5 mb-4" data-aos="fade-left"
                                    data-aos-duration="600">
                                    <i className="ri-pencil-ruler-line ri-4x"></i>
                                    <div className="pt-4">
                                        <h5 className="fw-bold pb-2">UX/UI Design</h5>
                                        <p className="text-muted mb-0">Intuitive, user-friendly, visually interacting interface.</p>
                                    </div>
                                </div>
                                <div className="bg-white rounded-4 shadow p-5" data-aos="fade-left" data-aos-duration="700">
                                    <i className="ri-seo-line ri-4x"></i>
                                    <div className="pt-4">
                                        <h5 className="fw-bold pb-2">Marketing & SEO</h5>
                                        <p className="text-muted mb-0">Customer focussed marketing and effective SEO strategies.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-6 col-12 mt-lg-5 pt-lg-5" data-aos="fade-left" data-aos-duration="800">
                                <div className="bg-white rounded-4 shadow p-5 mb-4">
                                    <i className="ri-pencil-ruler-2-line ri-4x"></i>
                                    <div className="pt-4">
                                        <h5 className="fw-bold pb-2">Brand Identity</h5>
                                        <p className="text-muted mb-0">Strategic, Cherishable and universal brand identity.</p>
                                    </div>
                                </div>
                                <div className="bg-white rounded-4 shadow p-5" data-aos="fade-left" data-aos-duration="900">
                                    <i className="ri-code-line ri-4x"></i>
                                    <div className="pt-4">
                                        <h5 className="fw-bold pb-2">Web Development</h5>
                                        <p className="text-muted mb-0">Custom, scalable, buffering free web development.</p>
                                    </div>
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