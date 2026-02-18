import { Link } from "react-router-dom"
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
export default function Footer() {
      useEffect(() => {
      AOS.init({ duration: 1000 });
    }, []);
    return(
        <>
      <footer className="footer bg-light">

        <div className="footer-top py-5 bg-white">
            <div className="container py-4">
                <div className="row g-4 g-md-5">
                    <div className="col-lg-3 col-md-6 col-12">
                        <div className="mb-5" data-aos="fade-up" data-aos-duration="700">
                            <h5 className="fw-bold pb-3">About Site</h5>
                            <p className="text-muted">Our focus is on delivering unique solutions, magnify online presence and driving scalable growth for customers business. Our expertise are web development, SEO and digital marketing services</p>
                        </div>
                        <div data-aos="fade-up" data-aos-duration="800">
                            <h5 className="fw-bold pb-3">Social Icons</h5>
                            <div className="d-flex align-items-center gap-4">
                                <Link to="/" className="link-secondary"><i className="ri-facebook-circle-fill ri-lg"></i></Link> <Link
                                    to="/" className="link-secondary"><i className="ri-twitter-fill ri-lg"></i></Link>
                                <Link to="/" className="link-secondary"><i className="ri-instagram-fill ri-lg"></i></Link> <Link
                                    to="/" className="link-secondary"><i className="ri-linkedin-box-fill ri-lg"></i></Link>
                                <Link to="/" className="link-secondary"><i className="ri-youtube-fill ri-lg"></i></Link> <Link to="/"
                                    className="link-secondary"><i className="ri-pinterest-fill ri-lg"></i></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-12">
                        <div className="mb-5" data-aos="fade-up" data-aos-duration="900">
                            <h5 className="fw-bold pb-3">Account</h5>
                            <ul className="list-unstyled d-grid gap-2">
                                <li><Link to="/" className="link-secondary">My Account</Link></li>
                                <li><Link to="/" className="link-secondary">my classNamees</Link></li>
                                <li><Link to="/" className="link-secondary">My Cart</Link></li>
                                <li><Link to="/login" className="link-secondary">Sign in</Link></li>
                            </ul>
                        </div>
                        <div data-aos="fade-up" data-aos-duration="900">
                            <h5 className="fw-bold pb-3">Quick Links</h5>
                            <ul className="list-unstyled d-grid gap-2">
                                <li><Link to="/" className="link-secondary">Organisation Team</Link></li>
                                <li><Link to="/" className="link-secondary">Press Enquiries</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-12">
                        <div className="mb-5" data-aos="fade-up" data-aos-duration="1000">
                            <h5 className="fw-bold pb-3">Site Menu</h5>
                            <ul className="list-unstyled d-grid gap-2">
                                <li><Link to="/" className="link-secondary">Services</Link></li>
                                <li><Link to="/" className="link-secondary">Our Team</Link></li>
                                <li><Link to="/" className="link-secondary">Pricing Plans</Link></li>
                                <li><Link to="/" className="link-secondary">We are hiring</Link></li>
                            </ul>
                        </div>
                        <div data-aos="fade-up" data-aos-duration="1000">
                            <h5 className="fw-bold pb-3">Top Instructors</h5>
                            <ul className="list-unstyled d-grid gap-2">
                                <li><Link to="/" className="link-secondary">Amber Murphey</Link></li>
                                <li><Link to="/" className="link-secondary">Kathryn Patel</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-12">
                        <div className="mb-5" data-aos="fade-up" data-aos-duration="1100">
                            <h5 className="fw-bold pb-3">Contact us</h5>
                            <div className="mb-4">
      <a href="tel:8368955806" className="text-decoration-none text-secondary-emphasis">
    8368955806
  </a>
                                <p className="text-secondary-emphasis mb-0">
                                      <a href="tel:9599443663" className="text-decoration-none text-secondary-emphasis">
    9599443663
  </a>
                                    </p>
                            </div>
                            <div>
                                <p className="text-secondary-emphasis mb-0">Need help or have a question?</p>
                                <p className="text-secondary-emphasis mb-0">Contact us at: <Link to="/"
                                        className="link-secondary"><span className="__cf_email__"
                                            data-cfemail="67021f060a170b0227000a060e0b4904080a"><a href="mailto:support@digitalindia.com" className="text-decoration-none text-secondary-emphasis">
  info@digitalanindia.com
</a></span></Link>
                                </p>
                            </div>
                        </div>
                        <div data-aos="fade-up" data-aos-duration="1200">
                            <h5 className="fw-bold pb-3">Useful Information</h5>
                            <ul className="list-unstyled d-grid gap-2">
                                <li><Link to="/" className="link-secondary">Cookies Policy</Link></li>
                                <li><Link to="/" className="link-secondary">Terms & Services</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
   
        <div className="bg-light py-3">
            <div className="container">
                <div className="row align-items-center justify-content-between py-4">
                    <div className="col-12 text-center">
                        <p className="text-center m-0 text-muted">Copyright © <Link to="https://digitalanindia.com/" className="text-black">Digitalanindia</Link> 2025</p>
                    </div>
                </div>
            </div>
        </div>
    </footer>
        </>
    )
}