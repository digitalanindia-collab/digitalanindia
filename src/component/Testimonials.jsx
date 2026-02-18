import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

export default function Testimonials() {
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
                            <h6 className="text-warning" data-aos="fade-up" data-aos-duration="700">TESTIMONIALS</h6>
                            <h1 className="fw-bolder pb-3 display-5 text-black" data-aos="fade-up" data-aos-duration="800">
                                What
                                Our Client’s Say</h1>
                            <p className="text-muted lead" data-aos="fade-up" data-aos-duration="900">Nullam condimentum leo
                                Here are some experience of our adorable client that found after working with us.Our testimonial proofs trust,satisfaction,gratitude after delivering experts services and dedicated support.</p>
                        </div>
                    </div>
                </div>
                <div className="row g-4">
                    <div className="col-lg-6 col-12" data-aos="fade-right" data-aos-duration="800">
                        <div className="bg-light rounded-4 text-center p-5">
                            <img src="/img/profile/1.jpeg" alt="testimonial"
                                className="img-fluid rounded-circle testimonial-img" />
                            <div className="pt-3">
                                <h5 className="fw-bold">Curifydental</h5>
                                <div className="text-muted mb-0">
                                    Working with Digitalanindia is a unimaginable experience. Their articulated approach of web development,UI/UX development and social media marketing restored our traffice and business growth.
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6 col-12" data-aos="fade-left" data-aos-duration="900">
                        <div className="bg-light rounded-4 text-center p-5">
                            <img src="/img/profile/2.jpeg" alt="testimonial"
                                className="img-fluid rounded-circle testimonial-img" />
                            <div className="pt-3">
                                <h5 className="fw-bold">Tilemarbleexperts</h5>
                                <div className="text-muted mb-0">
                                    Outsourcing our work to this agency transformed our digital persence with reducing cost. Their teams have professional attitude and are very reliable and trustworthy 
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