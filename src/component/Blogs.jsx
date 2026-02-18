import { Link } from "react-router-dom"
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
export default function Blogs() {
      useEffect(() => {
      AOS.init({ duration: 1000 });
    }, []);
    return(
        <>
      <div className="bg-light py-5">
            <div className="container py-4">
                <div className="row justify-content-center mb-5">
                    <div className="col-xl-7 col-lg-8 col-md-10 col-12">
                        <div className="text-center">
                            <h6 className="text-warning" data-aos="fade-up" data-aos-duration="700">BLOG</h6>
                            <h1 className="fw-bolder pb-3 display-5 text-black" data-aos="fade-up" data-aos-duration="800">
                                Latest from Blog</h1>
                            <p className="text-muted lead" data-aos="fade-up" data-aos-duration="900">Stay tuned with the latest highlight from our blog.Explore current industry trends and practicle strategies in web development,SEO,marketing and digital growth to upscale your business</p>
                        </div>
                    </div>
                </div>
                <div className="row g-5">
                    <div className="col-lg-4 col-md-6 col-12" data-aos="fade-up-right" data-aos-duration="700">
                        <div className="card border-0 rounded-4 shadow-sm overflow-hidden zoom-img">
                            <Link to="#" className="overflow-hidden"> <img src="/img/blog/1.jpeg"
                                    className="card-img-top overflow-hidden" alt="blog" /> </Link>
                            <div className="card-body p-4">
                                <div className="d-flex align-items-center gap-2 mb-3"><Link to="/"
                                        className="badge bg-warning rounded-pill p-2">AGENCY</Link> <Link to="/"
                                        className="badge bg-warning rounded-pill p-2">NEWS</Link></div>
                                <Link to="https://digitalanindia.in/">
                                    <h4 className="card-title fw-bold pb-2">How to teach your children through AI</h4>
                                </Link>
                                <p className="card-text text-muted mb-0">Teach your children now using AI by incorporating simple tools,personalized lessons,educational games,and get live update of your progress.…</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-12" data-aos="fade-up" data-aos-duration="800">
                        <div className="card border-0 rounded-4 shadow-sm overflow-hidden zoom-img">
                            <Link to="/https://digitalanindia.in/" className="overflow-hidden"> <img src="/img/blog/2.jpeg" className="card-img-top"
                                    alt="blog" />
                            </Link>
                            <div className="card-body p-4">
                                <Link to="/" className="badge bg-warning rounded-pill p-2 mb-3">NEWS</Link> <Link to="/">
                                    <h4 className="card-title fw-bold pb-2">Best coaching for computer</h4>
                                </Link>
                                <p className="card-text text-muted">Digitalanindia computer institute locatedin lane no 1 of Govind Puri South Delhi offers variety of computer courses to achieve niche expertise</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-12" data-aos="fade-up-left" data-aos-duration="900">
                        <div className="card border-0 rounded-4 shadow-sm overflow-hidden zoom-img">
                            <Link to="/https://digitalanindia.in/" className="overflow-hidden"> <img src="/img/blog/3.jpeg" className="card-img-top"
                                    alt="blog" />
                            </Link>
                            <div className="card-body p-4">
                                <Link to="/" className="badge bg-warning rounded-pill p-2 mb-3">NEWS</Link> <Link to="/">
                                    <h4 className="card-title fw-bold pb-2">Impact of AI in IT industry
                                    </h4>
                                </Link>
                                <p className="card-text text-muted">AI is rapidly transforming the IT industry by automating entire process, enhancing cyber security,improving business analytics,optimizing digital marketing.…</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        </>
    )
}