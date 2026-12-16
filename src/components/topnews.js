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
import EllipsisText from 'react-ellipsis-text';

function Topnews() {
  const [news, setNews] = useState([]);

  useEffect(() => {
    axios({
      method: 'post',
      url: apiurl + '/api/getnews',
      data: { token: 'feef' },
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('logintoken'),
      },
    }).then((res) => {
      setNews(res.data);
    });
  }, []);

  return (
    <div style={{ border: '2px solid #c7baaf47', padding: '12px' }}>
      <h4 className="yk-title-text">Top News</h4>
      {news.map((item) => {
        if (item.description != null) {
          return (
            <a
              key={item.id}
              href={'https://www.ywaymal.com/news_detail?news_id=' + item.id}
            >
              <div className="row mt-4 mt-sm-4 mt-md-0">
                <div className="col-6 col-md-12">
                  <img
                    src={apiurl + '/backend/admin/news/' + item.file}
                    className="align-self-start mr-3"
                    alt={item.title}
                    style={{ width: '100%' }}
                  />
                </div>
                <div className="col-6 col-md-12">
                  <p
                    style={{
                      fontSize: '14px',
                      fontWeight: 'bold',
                      color: 'black',
                      wordWrap: 'break-word',
                    }}
                  >
                    <EllipsisText text={item.title} length="111" />
                  </p>
                  <p style={{ fontSize: '14px', color: '#ffbc42' }}>
                    Date:{item.created_at}
                  </p>
                </div>
              </div>
            </a>
          );
        }

        return (
          <a key={item.id} href={item.link}>
            <div className="row mt-4 mt-sm-4 mt-md-0">
              <div className="col-6 col-md-12 col-lg-12">
                <img
                  src={apiurl + '/backend/admin/news/' + item.file}
                  className="align-self-start mr-3"
                  alt={item.title}
                  style={{ width: '100%' }}
                />
              </div>
              <div className="col-6 col-md-12 col-lg-12">
                <p style={{ fontSize: '14px', fontWeight: 'bold', color: 'black' }}>
                  <EllipsisText text={item.title} length="21" />
                </p>
                <p style={{ fontSize: '14px', color: '#ffbc42' }}>
                  Date:{item.created_at}
                </p>
              </div>
            </div>
          </a>
        );
      })}
    </div>
  );
}

export default Topnews;
