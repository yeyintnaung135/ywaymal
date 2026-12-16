import React from 'react';
import "../css/open-iconic-bootstrap.min.css";
import "../css/animate.css";

import "../css/owl.carousel.min.css";
import "../css/owl.theme.default.min.css";
import "../css/magnific-popup.css";
import "../css/aos.css";
import "../css/ionicons.min.css";
import "../css/bootstrap-datepicker.css";
import "../css/jquery.timepicker.css";
import "../css/flaticon.css";
import "../css/icomoon.css";
import "../css/style.css";
const Footerpage=()=>{
    return (
        <div>
        <footer className="ftco-footer ftco-bg-dark ftco-section">
        <div className="container">
        <div className="row mb-5">
        <div className="col-md">
        <div className="ftco-footer-widget mb-4">
        <h2 className="ftco-heading-2">YwayMal</h2>
        <p>We develope a website, Anonymous Comments & Vote for Candidates, for the 2020 candidates in
    Myanmar, CSOs, NGOs and communities in order to create a better society....</p>
        <ul className="ftco-footer-social list-unstyled float-md-left float-lft mt-5">
        <li className="ftco-animate"><a href="#"><span className="icon-twitter"></span></a></li>
        <li className="ftco-animate"><a href="#"><span className="icon-facebook"></span></a></li>
        <li className="ftco-animate"><a href="#"><span className="icon-instagram"></span></a></li>
        </ul>
        </div>
        </div>
        <div className="col-md">
        <div className="ftco-footer-widget mb-4 ml-md-5">
        <h2 className="ftco-heading-2">Useful Links</h2>
    <ul className="list-unstyled">
        <li><a href="#" className="py-2 d-block">Blog</a></li>
        <li><a href="#" className="py-2 d-block">Rooms</a></li>
        <li><a href="#" className="py-2 d-block">Amenities</a></li>
        <li><a href="#" className="py-2 d-block">Gift Card</a></li>
    </ul>
    </div>
    </div>
    <div className="col-md">
        <div className="ftco-footer-widget mb-4">
        <h2 className="ftco-heading-2">Privacy</h2>
        <ul className="list-unstyled">
        <li><a href="#" className="py-2 d-block">Career</a></li>
        <li><a href="#" className="py-2 d-block">About Us</a></li>
    <li><a href="#" className="py-2 d-block">Contact Us</a></li>
    <li><a href="{{url('logout')}}" className="py-2 d-block">Logout</a></li>
        </ul>
        </div>
        </div>
        <div className="col-md">
        <div className="ftco-footer-widget mb-4">
        <h2 className="ftco-heading-2">Have a Questions?</h2>
    <div className="block-23 mb-3">
        <ul>
        <li><span className="icon icon-map-marker"></span><span className="text">628/636 Merchant Road, Between 29th and 30th street, Yangon · Opens Monday to Friday
    </span>
    </li>
    <li><a href="#"><span className="icon icon-phone"></span><span
className="text">09455092305</span></a></li>
        <li><a href="#"><span className="icon icon-envelope"></span><span
className="text">admin@ywaymal.com</span></a>
    </li>
    </ul>
    </div>
    </div>
    </div>
    </div>
    <div className="row">
        <div className="col-md-12 text-center">

        <p>
    Copyright &copy;
            {/*<script>document.write(new Date().getFullYear());</script>*/}
    All rights reserved | This template is made with
            <i className="icon-heart color-danger"
    aria-hidden="true"></i> by <a
    href="https://colorlib.com" target="_blank">Ye Yint Naung</a>
   </p>
    </div>
    </div>
    </div>
    </footer>
        </div>


    )
}
export default Footerpage;