import { Link } from "react-router-dom"
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
export default function PricingPlans() {
      useEffect(() => {
      AOS.init({ duration: 1000 });
    }, []);
    return(
        <>
        <div className="py-5">
            <div className="container py-5">
                <div className="row justify-content-center mb-5">
                    <div className="col-xl-7 col-lg-8 col-md-10 col-12">
                        <div className="text-center">
                            <h6 className="text-warning" data-aos="fade-up" data-aos-duration="700">PRICING PLANS</h6>
                            <h1 className="fw-bolder pb-3 display-5 text-black" data-aos="fade-up" data-aos-duration="800">
                                The
                                Best Solutions for Our Clients</h1>
                            <p className="text-muted lead" data-aos="fade-up" data-aos-duration="900">
                               We offer flexible,transparent solutions according to your pricing plan and business needs. Select the best package to enhance your growth, streamline operations and achieve measurable growth like your peers.</p>
                        </div>
                    </div>
                </div>
                <div className="row g-4 g-md-5">
                    <div className="col-lg-4 col-md-6 col-12" data-aos="fade-up-right" data-aos-duration="800">
                        <div className="card border-0 text-center rounded-4 shadow overflow-hidden p-5">
                            <div className="card-header bg-transparent border-0">
                                <h5 className="card-text">Basic Plan</h5>
                                <h1 className="card-title fw-bolder display-2">₹3000</h1>
                            </div>
                            <div className="card-body d-flex justify-content-center">
                                <ul className="list-unstyled d-grid gap-3 text-start">
                                    <li><i className="ri-check-line ri-lg text-warning me-2"></i>SEO Audits</li>
                                    <li><i className="ri-check-line ri-lg text-warning me-2"></i>SEO Management</li>
                                    <li className="text-secondary-emphasis"><i className="ri-close-fill ri-lg me-2"></i>SEO
                                        Copywriting</li>
                                    <li className="text-secondary-emphasis"><i className="ri-close-fill ri-lg me-2"></i>Link
                                        Building</li>
                                    <li className="text-secondary-emphasis"><i className="ri-close-fill ri-lg me-2"></i>Site
                                        Migration</li>
                                </ul>
                            </div>
                            <div className="card-footer bg-transparent border-0"><Link to="/"
                                    className="btn btn-warning btn-lg">GET
                                    STARTED</Link></div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-12" data-aos="fade-up" data-aos-duration="900">
                        <div className="card border-0 text-center rounded-4 shadow overflow-hidden p-5">
                            <div className="card-header bg-transparent border-0">
                                <h5 className="card-text">Standart Plan</h5>
                                <h1 className="card-title fw-bolder display-2">₹6000</h1>
                            </div>
                            <div className="card-body d-flex justify-content-center">
                                <ul className="list-unstyled d-grid gap-3 text-start">
                                    <li><i className="ri-check-line ri-lg text-warning me-2"></i>SEO Audits</li>
                                    <li><i className="ri-check-line ri-lg text-warning me-2"></i>SEO Management</li>
                                    <li><i className="ri-check-line ri-lg text-warning me-2"></i>Content Optimization</li>
                                    <li className="text-secondary-emphasis"><i className="ri-close-fill ri-lg me-2"></i>Keyword Research</li>
                                    <li className="text-secondary-emphasis"><i className="ri-close-fill ri-lg me-2"></i>Performance Reporting</li>
                                </ul>
                            </div>
                            <div className="card-footer bg-transparent border-0"><Link href="#"
                                    className="btn btn-warning btn-lg">GET
                                    STARTED</Link></div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-12" data-aos="fade-up-left" data-aos-duration="1000">
                        <div className="card border-0 text-center rounded-4 shadow overflow-hidden p-5">
                            <div className="card-header bg-transparent border-0">
                                <h5 className="card-text">Premium Plan</h5>
                                <h1 className="card-title fw-bolder display-2">₹9000</h1>
                            </div>
                            <div className="card-body d-flex justify-content-center">
                                <ul className="list-unstyled d-grid gap-3 text-start">
                                    <li><i className="ri-check-line ri-lg text-warning me-2"></i>Advanced SEO strategy</li>
                                    <li><i className="ri-check-line ri-lg text-warning me-2"></i>Custom web development</li>
                                    <li><i className="ri-check-line ri-lg text-warning me-2"></i>UI/UX enhancement</li>
                                    <li><i className="ri-check-line ri-lg text-warning me-2"></i>Brand identity design</li>
                                    <li><i className="ri-check-line ri-lg text-warning me-2"></i>Comprehensive Analytics Reporting</li>
                                </ul>
                            </div>
                            <div className="card-footer bg-transparent border-0"><Link to="#"
                                    className="btn btn-warning btn-lg">GET
                                    STARTED</Link></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}