import { Link } from "react-router-dom"
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
export default function ProfessionalTeam() {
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
                            <h6 className="text-warning" data-aos="fade-up" data-aos-duration="700">GOOD WORK, GOOD PEOPLE
                            </h6>
                            <h1 className="fw-bolder pb-3 display-5 text-black" data-aos="fade-up" data-aos-duration="800">
                                Our
                                Professional Team</h1>
                            <p className="text-muted lead" data-aos="fade-up" data-aos-duration="900">
                                It is our some professional team of skilled designer,developer and digital marketers that delivers innovative solutions, unimaginable service and scalable results to esteemed customers.</p>
                        </div>
                    </div>
                </div>
                <div className="row g-4">
                    <div className="col-lg-4 col-md-6 col-12" data-aos="flip-up" data-aos-duration="800">
                        <div className="card bg-transparent border-0 rounded-0 text-center">
                            <img src="/img/profile/1.jpeg" className="card-img-top rounded-4" alt="team" />
                            <div className="card-body pt-4">
                                <h5 className="card-title fw-bold">Sanjeev Pathak</h5>
                                <p className="card-text text-muted mb-0">Chief Executive</p>
                            </div>
                            <div
                                className="card-footer bg-transparent border-0 d-flex align-items-center justify-content-center gap-3">
                                <Link to="/" className="link-dark bg-white rounded-circle shadow icon-sm hover:bg-warning"><i
                                        className="ri-facebook-fill"></i></Link>
                                <Link to="/" className="link-dark bg-white rounded-circle shadow icon-sm hover:bg-warning"><i
                                        className="ri-twitter-fill"></i></Link>
                                <Link to="/" className="link-dark bg-white rounded-circle shadow icon-sm hover:bg-warning"><i
                                        className="ri-instagram-fill"></i></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-12" data-aos="flip-up" data-aos-duration="900">
                        <div className="card bg-transparent border-0 rounded-0 text-center">
                            <img src="/img/profile/2.jpeg" className="card-img-top rounded-4" alt="team" />
                            <div className="card-body pt-4">
                                <h5 className="card-title fw-bold">Vishal Singh</h5>
                                <p className="card-text text-muted mb-0">Developer</p>
                            </div>
                            <div
                                className="card-footer bg-transparent border-0 d-flex align-items-center justify-content-center gap-3">
                                <Link to="/" className="link-dark bg-white rounded-circle shadow icon-sm hover:bg-warning"><i
                                        className="ri-facebook-fill"></i></Link>
                                <Link to="/" className="link-dark bg-white rounded-circle shadow icon-sm hover:bg-warning"><i
                                        className="ri-twitter-fill"></i></Link>
                                <Link to="/" className="link-dark bg-white rounded-circle shadow icon-sm hover:bg-warning"><i
                                        className="ri-instagram-fill"></i></Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-12" data-aos="flip-up" data-aos-duration="1000">
                        <div className="card bg-transparent border-0 rounded-0 text-center">
                            <img src="/img/profile/3.jpeg" className="card-img-top rounded-4" alt="team" />
                            <div className="card-body pt-4">
                                <h5 className="card-title fw-bold">Arisha Hussain</h5>
                                <p className="card-text text-muted mb-0">Business Development Manager</p>
                            </div>
                            <div
                                className="card-footer bg-transparent border-0 d-flex align-items-center justify-content-center gap-3">
                                <Link tp="/" className="link-dark bg-white rounded-circle shadow icon-sm hover:bg-warning"><i
                                        className="ri-facebook-fill"></i></Link>
                                <Link tp="/" className="link-dark bg-white rounded-circle shadow icon-sm hover:bg-warning"><i
                                        className="ri-twitter-fill"></i></Link>
                                <Link tp="/" className="link-dark bg-white rounded-circle shadow icon-sm hover:bg-warning"><i
                                        className="ri-instagram-fill"></i></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}