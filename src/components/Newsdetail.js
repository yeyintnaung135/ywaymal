import React, { useEffect, useState } from 'react';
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
import apiurl from '../helpers/apiurl';
import axios from 'axios';
import { initUiEffects } from '../helpers/initUiEffects';
import Ads from './Ads';

function Newsdetail() {
  const [newsDetail, setNewsDetail] = useState({});
  const newsId = new URLSearchParams(window.location.search).get('news_id');

  useEffect(() => {
    axios({
      method: 'post',
      url: apiurl + '/api/getnewsdetail/' + newsId,
      data: { token: 'feef' },
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('logintoken'),
      },
    }).then((res) => {
      setNewsDetail(res.data);
      localStorage.setItem('desc', res.data.description);
    });

    initUiEffects();
  }, [newsId]);

  return (
    <div>
      <Header_menu_cat name={{ one: '', two: 'menu_active', three: '' }} />
      <div className="row" style={{ marginTop: '22px' }} />

      <div className="row no-gutters pb-4 pb-sm-4 pb-md-4 pb-lg-4 ml-2 mr-2 md-2 ml-md-4 mr-md-4">
        <Categories />

        <div className="col-sm-12 col-md-6 col-lg-8">
          <div className="col-sm-12">
            <div className="row no-guitters d-flex">
              <div className="col-sm-12" style={{ paddingTop: '23px' }}>
                <div className="pb-md-5">
                  <img
                    className="d-block w-100"
                    src={apiurl + '/backend/admin/news/' + newsDetail.file}
                    alt={newsDetail.title || 'News'}
                    style={{ height: 'auto' }}
                  />
                  <div className="col-12">
                    <p className="yk-title-text-two mt-4">{newsDetail.title}</p>
                  </div>
                  <p>{newsDetail.description}</p>
                  <div className="mic-info">Date:{newsDetail.created_at}</div>
                  <br />
                </div>
              </div>
            </div>
          </div>
          <div className="col-sm-12" style={{ borderBottom: '2px solid #f1e6be' }}>
            &nbsp;
          </div>
        </div>

        <div className="col-12 col-sm-12 col-md-2 col-lg-2">
          <Ads />
          <Topnews />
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

export default Newsdetail;
