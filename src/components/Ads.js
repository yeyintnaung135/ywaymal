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
import apiurl from '../helpers/apiurl';
import axios from 'axios';

function Ads() {
  const [ads, setAds] = useState([]);
  const [secads, setSecads] = useState([]);

  useEffect(() => {
    axios({
      method: 'post',
      url: apiurl + '/api/getadver',
      data: { token: 'feef' },
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('logintoken'),
      },
    }).then((res) => {
      setAds(res.data.ads);
      setSecads(res.data.secads);
    });
  }, []);

  const renderCarouselItems = (items) =>
    items.map((item, key) => (
      <div className={`carousel-item${key === 0 ? ' active' : ''}`} key={item.id || key}>
        <a href={item.link}>
          <img
            className="d-block w-100"
            src={apiurl + '/backend/admin/ads/' + item.image}
            alt="Advertisement"
            style={{ height: '300px', width: key === 0 ? '80%' : undefined }}
          />
        </a>
      </div>
    ));

  return (
    <div className="to_hide_ads">
      <div>
        <div
          id="ads1"
          className="carousel carousel-fade slide"
          data-ride="carousel"
          style={{ height: '300px' }}
        >
          <div className="carousel-inner">{renderCarouselItems(ads)}</div>
          <a className="carousel-control-prev" href="#ads1" role="button" data-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true" />
            <span className="sr-only">Previous</span>
          </a>
          <a className="carousel-control-next" href="#ads1" role="button" data-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true" />
            <span className="sr-only">Next</span>
          </a>
        </div>
      </div>
      <div>
        <div
          id="ads2"
          className="carousel carousel-fade slide"
          data-ride="carousel"
          style={{ height: '300px' }}
        >
          <div className="carousel-inner">{renderCarouselItems(secads)}</div>
          <a className="carousel-control-prev" href="#ads2" role="button" data-slide="prev">
            <span className="carousel-control-prev-icon" aria-hidden="true" />
            <span className="sr-only">Previous</span>
          </a>
          <a className="carousel-control-next" href="#ads2" role="button" data-slide="next">
            <span className="carousel-control-next-icon" aria-hidden="true" />
            <span className="sr-only">Next</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Ads;
