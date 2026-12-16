import React, { useEffect, useState } from 'react';
import '../css/open-iconic-bootstrap.min.css';
import '../css/animate.css';
import '../css/owl.carousel.min.css';
import '../css/owl.theme.default.min.css';
import '../css/magnific-popup.css';
import '../css/aos.css';
import '../css/ionicons.min.css';
import '../css/bootstrap-datepicker.css';
import '../css/jquery.timepicker.css';
import '../css/flaticon.css';
import '../css/icomoon.css';
import '../css/style.css';
import EllipsisText from 'react-ellipsis-text';
import axios from 'axios';
import apiurl from '../helpers/apiurl';
import { Link } from 'react-router-dom';

function MainSlider() {
  const [sliders, setSliders] = useState([]);

  useEffect(() => {
    axios({
      method: 'post',
      url: apiurl + '/api/getsliders',
      data: { token: localStorage.getItem('logintoken') },
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('logintoken'),
      },
    }).then((res) => {
      setSliders(res.data);
    });
  }, []);

  return (
    <div id="carouselExampleControls" className="carousel slide" data-ride="carousel">
      <div className="carousel-inner yk-car" style={{ borderRadius: '5px' }}>
        {sliders.map((item, key) => (
          <div
            className={`carousel-item${key === 0 ? ' active' : ''}`}
            key={item.id}
          >
            <Link to={{ pathname: '/slider_detail', search: '?slider_id=' + item.id }}>
              <img
                className="d-block w-100 yk-cc"
                src={apiurl + '/backend/admin/news/' + item.images}
                alt="Slide"
              />
            </Link>
            <Link
              className="btn btn-danger"
              style={{ width: '100%', color: 'white' }}
              to={{ pathname: '/slider_detail', search: '?slider_id=' + item.id }}
            >
              <EllipsisText text={item.description} length="85" />
            </Link>
          </div>
        ))}
      </div>
      <a
        className="carousel-control-prev"
        href="#carouselExampleControls"
        role="button"
        data-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true" />
        <span className="sr-only">Previous</span>
      </a>
      <a
        className="carousel-control-next"
        href="#carouselExampleControls"
        role="button"
        data-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true" />
        <span className="sr-only">Next</span>
      </a>
    </div>
  );
}

export default MainSlider;
