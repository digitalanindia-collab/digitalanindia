import { Link } from "react-router-dom"
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
export default function Navbar() {
          useEffect(() => {
          AOS.init({ duration: 1000 });
        }, []);
    return(
        <>
         <nav className="navbar osahan-main-nav navbar-expand web-agency-nav py-4 py-lg-0 w-100">
                <div className="container">
                    <div className="position-relative d-flex align-items-center gap-2 site-brand">
                        <i className="ri-rocket-line fs-2 lh-1 text-black"></i>
                        <div className="lh-1">
                            <h5 className="fw-bold m-0 text-black">Digitalanindia</h5>
                          
                        </div>
                        <Link  to="/index"></Link>
                    </div>
                    <div className="collapse navbar-collapse">
                        <ul className="navbar-nav me-auto ms-lg-5 gap-5 m-none">
                            <li className="nav-item">
                                <Link className="nav-link active" to="/"><i className="ri-apps-2-line"></i> Home</Link>
                            </li>
                            <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
                            <li className="nav-item dropdown osahan-mega-menu position-static">
                                <Link className="nav-link dropdown-toggle" to="#" role="button" data-bs-toggle="dropdown"
                                    aria-expanded="false"> Services </Link>
                                <ul
                                    className="dropdown-menu w-100 m-0 border-opacity-10 border-dark border-top border-bottom p-0 start-0 end-0 rounded-0">
                                    <li>
                                        <div className="dropdown-mega-content  container">
                                            <div className="row g-0">
                                                <div
                                                    className="col-lg-3 p-5 border-end border-start border-opacity-10 border-dark">
                                                    <h6 className="dropdown-mega-sub-title mb-3 fw-bold">Digital Marketing</h6>
                                                    <ul className="dropdown-mega-sub-nav list-unstyled">
                                                      <li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    SEO Audits
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Keyword Research
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Backlink Analysis
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    On-Page SEO
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Off-Page SEO
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Technical SEO
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Local SEO
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Content Optimization
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    SEO Reporting
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Competitor Analysis
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    SEO Strategy
  </Link>
</li>

                                                    </ul>
                                                </div>
                                                <div className="col-lg-3 p-5 border-end border-opacity-10 border-dark">
                                                    <h6 className="dropdown-mega-sub-title mb-3 fw-bold">Web design and development</h6>
                                                    <ul className="dropdown-mega-sub-nav list-unstyled">
                                                   <li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Responsive Design
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    UI/UX Design
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Frontend Development
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Backend Development
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Full-Stack Development
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    CMS Integration
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    E-commerce Solutions
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Website Optimization
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Mobile-Friendly Design
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    API Integration
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Website Maintenance
  </Link>
</li>

                                                    </ul>
                                                </div>
                                                <div className="col-lg-3 p-5 border-end border-opacity-10 border-dark">
                                                    <h6 className="dropdown-mega-sub-title mb-3 fw-bold">Ecommerce solutions</h6>
                                                    <ul className="dropdown-mega-sub-nav list-unstyled">
                                                       <li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Online Store Setup
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Shopping Cart Integration
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Payment Gateway
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Product Management
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Order Management
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Inventory Management
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Shipping & Logistics
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Customer Management
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Marketing & SEO
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Analytics & Reporting
  </Link>
</li>
<li>
  <Link className="dropdown-item px-0 py-1 bg-transparent" to="#">
    Security & Compliance
  </Link>
</li>

                                                    </ul>
                                                </div>
                                                {/* <div
                                                    className="col-lg-3 dropdown-mega-sub-content-block d-none d-lg-block bg-light p-5 osahan-dropdown-box border-end border-opacity-10 border-dark">
                                                    <img src="/img/logo.png"
                                                        className="img-fluid content-block-image osahan-dropdown-box-logo"
                                                        alt="#" width="110" />
                                                    <h5 className="text-dark mt-5 mb-2"> Multi-Purpose</h5>
                                                    <h1 className="text-primary fw-bold">And Powerful Bootstrap based </h1>
                                                    <p className="lead mb-5">
                                                        Template with 180+ Valid Multi-Page & One-Page Layouts

                                                    </p>
                                                    <Link className="btn btn-primary px-5 py-3" to="#">GET STARTED</Link>
                                                </div> */}
                                            </div>
                                        </div>
                                    </li>
                                </ul>
                            </li>
                          
                            <li className="nav-item"><Link className="nav-link" to="/contact">Location</Link></li>
                            <li className="nav-item"><Link className="nav-link" to="/blogs">Blogs</Link></li>
                            {/* <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li> */}
                        </ul>
                        <div className="d-flex align-items-center gap-4 ms-auto">
                            <Link to="/login" className="link-dark d-none d-lg-block"><i
                                    className="ri-account-circle-line me-2"></i>Login</Link>
                            <Link to="/contact" className="btn btn-warning rounded-pill px-3 d-none d-lg-block">Get in Touch</Link>
                            {/* <Link to="/contact" className="link-dark d-lg-none" data-bs-toggle="offcanvas"
                                data-bs-target="#sidebarnav" aria-controls="sidebarnav"><i
                                    className="ri-menu-3-line ri-lg"></i></Link> */}
                        </div>
                    </div>
                </div>
            </nav>
        </>
    )
}