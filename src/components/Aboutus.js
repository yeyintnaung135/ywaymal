import React from 'react';
import '../css/open-iconic-bootstrap.min.css';
import '../css/animate.css';
import '../css/owl.carousel.min.css';
import '../css/owl.theme.default.min.css';
import '../css/magnific-popup.css';
import '../css/aos.css';
import '../css/ionicons.min.css';
import '../css/flaticon.css';
import '../css/icomoon.css';
import '../css/style.css';
import '../css/custom.css';
import Categories from './Categories';
import Header_menu_cat from './Header_menu_cat';
import Footerpage from './footerpage';
import Topnews from './topnews';
import Ads from './Ads';

function Aboutus() {
  return (
    <div>
      <Header_menu_cat name={{ one: '', two: 'menu_active', three: '' }} />
      <div className="row" style={{ marginTop: '22px' }} />

      <div className="row col-sm-12">
        <Categories />

        <div className="col-12 col-md-8 pr-0 ml-3 ml-sm-0">
          <div className="col-md-12" style={{ textAlign: 'center' }}>
            <h5 className="mb-1 yk-title-text" style={{ textAlign: 'center' }}>
              About Us
            </h5>
          </div>
          <br />
          <div className="row col-sm-12 pr-0">
            <div style={{ paddingTop: '23px', color: 'black' }}>
              <p>
                We develope a website, ACVC (Anonymous Comments & Vote for Candidates), for the
                2020 candidates in Myanmar, CSOs, NGOs and communities in order to create a
                better society.
              </p>
              <p>
                Our website is designed to educate the communities to understand civic
                education such as the respective roles and responsibilities of citizens,
                government, political and special interests, the mass media, and the
                business and non- profit sectors, as well as the significance of periodic
                and competitive elections. Voter information and voter education, however,
                may be part of larger civic education endeavor. On the other hand, we design
                to mitigate problems of misinformation, hate speech, and diversity for 2020
                general election.
              </p>
              <br />

              <div className="col-md-12" style={{ textAlign: 'center' }}>
                <h6 className="mb-1 yk-title-text" style={{ textAlign: 'center' }}>
                  Our Team
                </h6>
              </div>
              <br />
              <br />
              <div className="row col-sm-12">
                <div className="col-md-12 col-lg-6">
                  <div>
                    <img
                      src={process.env.PUBLIC_URL + '/images/myn.jpg'}
                      alt="Yin Nyein Hmway"
                      style={{ width: '100%', borderRadius: '22px', height: '222px' }}
                    />
                  </div>
                  <br />
                  <div style={{ textAlign: 'center' }}>
                    <span style={{ fontWeight: 'bold' }}>Yin Nyein Hmway</span>
                    <p>Founder Media-Based Political Analyst</p>
                  </div>
                </div>
                <div className="col-md-12 col-lg-6">
                  <div>
                    <img
                      src={process.env.PUBLIC_URL + '/images/klc.jpg'}
                      alt="Thura Hein"
                      style={{ width: '100%', borderRadius: '22px', height: '222px' }}
                    />
                  </div>
                  <br />
                  <div style={{ textAlign: 'center' }}>
                    <span style={{ fontWeight: 'bold' }}>Thura Hein</span>
                    <p>
                      Member BBA in International Business Management at Siam Technology
                      College, Bangkok,Thailand
                    </p>
                  </div>
                </div>
              </div>

              <br />

              <ul className="ftco-social d-flex">
                <li className="ftco-animate fadeInUp ftco-animated">
                  <a href="#"><span className="icon-twitter" /></a>
                </li>
                <li className="ftco-animate fadeInUp ftco-animated">
                  <a href="#"><span className="icon-facebook" /></a>
                </li>
                <li className="ftco-animate fadeInUp ftco-animated">
                  <a href="#"><span className="icon-google-plus" /></a>
                </li>
                <li className="ftco-animate fadeInUp ftco-animated">
                  <a href="#"><span className="icon-instagram" /></a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-12 col-md-2 col-lg-2">
          <Ads />
          <Topnews />
        </div>

        <div className="col-sm-12" style={{ borderBottom: '2px solid #f1e6be' }}>
          &nbsp;
        </div>
      </div>

      <section className="ftco-section">
        <div className="container col-sm-6" />
      </section>

      <Footerpage />

      <div id="ftco-loader" className="show fullscreen">
        <svg className="circular" width="48px" height="48px">
          <circle
            className="path-bg"
            cx="24"
            cy="24"
            r="22"
            fill="none"
            strokeWidth="4"
            stroke="#eeeeee"
          />
          <circle
            className="path"
            cx="24"
            cy="24"
            r="22"
            fill="none"
            strokeWidth="4"
            strokeMiterlimit="10"
            stroke="#F96D00"
          />
        </svg>
      </div>
    </div>
  );
}

export default Aboutus;
