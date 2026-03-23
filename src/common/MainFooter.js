import React from 'react'
import './../common/MainFooter.css'

export default function MainFooter() {
  return (
    <footer id="main-footer" className="padded">
  <div className="container"/>
    <div className="row">
      <div className="col-lg-2 col-md-2 col-6">
        <h4>Features</h4>
        <ul className="iconlist">
          <li className="mb-2"><a href="">Help Center</a></li>
          <li className="mb-2"><a href="">Paid with Moblie</a></li>
          <li className="mb-2"><a href="">Status</a></li>
          <li className="mb-2"><a href="">Changelog</a></li>
          <li className="mb-2"><a href="">Contact Support</a></li>
        </ul>
      </div>

      <div className="col-lg-2 col-md-2 col-6">
        <h4>Support</h4>
        <ul className="iconlist">
          <li className="mb-2"><a href="">Home</a></li>
          <li className="mb-2"><a href="">About</a></li>
          <li className="mb-2"><a href="">FAQs</a></li>
          <li className="mb-2"><a href="">Support</a></li>
          <li className="mb-2"><a href="">Contact</a></li>
        </ul>
      </div>

      <div className="col-lg-2 col-md-2 col-6">
        <h4>Trending</h4>
        <ul className="iconlist">
          <li className="mb-2"><a href="">Shop</a></li>
          <li className="mb-2"><a href="">Portfolio</a></li>
          <li className="mb-2"><a href="">Blog</a></li>
          <li className="mb-2"><a href="">Events</a></li>
          <li className="mb-2"><a href="">Forums</a></li>
        </ul>
      </div>

      <div className="col-lg-2 col-md-2 col-6">
        <h4>Get to Know us</h4>
        <ul className="iconlist">
          <li className="mb-2"><a href="">Corporate</a></li>
          <li className="mb-2"><a href="">Agency</a></li>
          <li className="mb-2"><a href="">eCommerce</a></li>
          <li className="mb-2"><a href="">Personal</a></li>
          <li className="mb-2"><a href="">OnePage</a></li>
        </ul>
      </div>
      
      <div className="col-lg-4 col-md-4 text-md-end"> 
        <p>We believe in <strong>Simple</strong>, <strong>Creative</strong> & <strong>Flexible</strong> Design Standards with a Retina & Responsive Approach. Browse the amazing Features this template offers.</p>
      
        <div className="d-flex justify-content-md-end">
          <a href="" className="social-icon icob-facebook">icon</a>
          <a href="" className="social-icon icob-instagram">icon</a>
          <a href="" className="social-icon icob-paypal">icon</a>
          <a href="" className="social-icon icob-apple">icon</a>
        </div>
      </div>
    </div>

    
    <hr/>

    <div className="d-flex aling-items-center col justify-content-center formu ">
      <form className="row g-3">
        <div className="col-auto">
          <label for="staticEmail2" className="visually-hidden">Email</label>
          <input type="text" readonly className="form-control-plaintext" id="staticEmail2" value="Refer a startup, get 1,500"/>
        </div>
        <div className="col-auto">
          <label for="inputPassword2" className="visually-hidden">Password</label>
          <input type="password" className="form-control" id="inputPassword2" placeholder="Enter Your Email Addres"/>
        </div>
        <div className="col-auto">
          <button type="submit" className="btn btn-primary mb-3">Suscribe</button>
        </div>
      </form>
    </div>


    <hr/>

    <p className="text-style">Proactively grow leveraged functionalities without bricks-and-clicks outsourcing. Dramatically facilitate user-centric users rather than strategic web services. Interactively disintermediate innovative supply chains without error-free supply chains. Dynamically promote mission-critical e-markets for market-driven solutions. Synergistically target functional imperatives and functionalized alignments.</p>
    <p className="text-style">Proactively create holistic opportunities whereas effective technologies. Globally syndicate timely internal or "organic" sources via leading-edge niches. Conveniently parallel task global outsourcing whereas cutting-edge ROI. Appropriately unleash proactive deliverables before viral ROI. Efficiently recaptiualize distinctive processes rather than ubiquitous vortals.</p>
    <p className="text-style">Progressively iterate cooperative leadership through installed base processes. Progressively optimize magnetic e-tailers with corporate data. Seamlessly leverage existing backward-compatible networks vis-a-vis out-of-the-box mindshare. Efficiently formulate visionary intellectual capital before corporate e-markets. Enthusiastically streamline.</p>
  <div/>
  <section id="footer" className="padded dark">
  <div className="container">
    <nav className="navbar">
      <h6>Copyrights © 2014 All Rights Reserved by Canvas Inc.</h6>

        <nav aria-label="breadcrumb">
          <ol className="breadcrumb nav justify-content-end">
            <li className="breadcrumb-item"><a href="#">About</a></li>
            <li className="breadcrumb-item"><a href="#">Features</a></li>
            <li className="breadcrumb-item"><a href="#">FAQs</a></li>
            <li className="breadcrumb-item"><a href="#">Contact</a></li>
          </ol>
        </nav>
    </nav>
  </div>
</section>

</footer>


  )
}
