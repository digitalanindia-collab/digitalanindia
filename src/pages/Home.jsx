

import Banner from '../component/Banner';
import Blogs from '../component/Blogs';
import Footer from '../component/Footer';
import Navbar from '../component/Navbar';
import PricingPlans from '../component/PricingPlans';
import ProfessionalTeam from '../component/ProfessionalTeam';
import Testimonials from '../component/Testimonials';
import Project from '../component/Project';
import Services from '../component/Services';
import NavSlider from '../component/NavSlider';



import { useState,useEffect } from 'react';

// import './assets/css/style.css';
// import './assets/css/common.css';


// import common from '..public/common'

export default function Home() {
   const [loading, setLoading] = useState(true);
  useEffect(() => {
   setTimeout(() => {
      setLoading(false);
    }, 2000);
  },2000)
  return (
<>
 {loading && (
        <div className="page-loading active">
          <div className="page-loading-inner">
            <div className="page-spinner"></div>
            <span>Loading...</span>
          </div>
        </div>
      )}
        <div class="background-img vh-100 d-flex align-items-center flex-column">

<Navbar />
<Banner />
</div>
<Services />
<Project />
<PricingPlans />
<ProfessionalTeam />
<Testimonials />
<Blogs />
<Footer />
{/* <NavSlider />  */}
   
</>
  );
}


