import { Link } from "react-router-dom"
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
export default function Banner() {
    useEffect(() => {
  AOS.init({ duration: 1000 });
    },[])
    return(
        <>
       <div className="py-5 m-auto">
                <div className="container pb-lg-5 mb-lg-5">
                    <div className="row justify-content-center">
                        <div className="col-lg-7 col-12">
                            <h1 className="fw-bolder display-2 pb-4 text-black" data-aos="fade-up" data-aos-duration="600">
                                Welcome to Website Web Agency</h1>
                            <div className="row mb-2">
                                <div className="col-xl-8 col-lg-6 col-8">
                                    <h3 className="fw-semibold lh-base" data-aos="fade-up" data-aos-duration="700">Crafting
                                        Digital Excellence for Your Business</h3>
                                </div>
                                <div className="col-lg-4 col-4 text-end"><Link to="/"
                                        className="btn btn-warning shadow btn-lg rounded-pill px-4" data-aos="fade-up"
                                        data-aos-duration="800">More Details</Link></div>
                            </div>
                            <div className="d-flex gap-4" data-aos="fade-up" data-aos-duration="800">
                                <p className="m-0 lead text-muted">Digitalanindia is a one of the most leading agency of Delhi which empowers small or large enterprises to sell more product online or grow their business.</p>
                                <img src="/img/header-arrow-12.png" alt="" className="img-fluid me-lg-5" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}