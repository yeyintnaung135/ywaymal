import React from 'react';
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

function Categories() {
  return (
    <div className="col-12 col-sm-12 col-md-3 col-lg-2 panel-group">
      <div className="panel-heading">
        <h4 className="panel-title" style={{ textAlign: 'center' }}>
          <div className="to_hide" style={{ border: '1px solid #e4dddd' }}>
            <a data-toggle="collapse" href="#collapse1">
              Categories <span className="fa fa-caret-down" />
            </a>
          </div>
        </h4>
      </div>
      <div
        id="collapse1"
        className="panel-collapse collapse show"
        style={{ marginBottom: '22px' }}
      >
        <ul className="list-group yk-list-group">
          <li className="yk-list-group text-center text-md-left" id="accordion">
            <div className="w-100 justify-content-between">
              <h5
                className="mb-1 text-center text-md-left yk-title-text"
                data-toggle="collapse"
                href="#collapseOne"
              >
                Services&nbsp;{' '}
                <span className="fa fa-chevron-circle-down" aria-hidden="true" />
              </h5>
            </div>
            <ul
              className="list-group list-group-flush collapse"
              id="collapseOne"
              data-parent="#accordion"
            >
              <li className="yk-list-group text-center text-md-left">
                <a href="https://www.ywaymal.com/threeminsvideos" style={{ color: 'black' }}>
                  3 mins Video Uploaded
                </a>
              </li>
              <li className="yk-list-group text-center text-md-left">
                <a href="https://www.ywaymal.com/oneminvideo" style={{ color: 'black' }}>
                  1 min Video Uploaded
                </a>
              </li>
              <li className="yk-list-group text-center text-md-left">Civic Education</li>
            </ul>
          </li>

          <li className="yk-list-group text-center text-md-left">
            <div className="w-100 justify-content-between">
              <h5
                className="mb-1 text-center text-md-left yk-title-text"
                data-toggle="collapse"
                href="#collapseTwo"
              >
                News &nbsp; &nbsp; &nbsp; &nbsp;
                <span className="fa fa-chevron-circle-down" aria-hidden="true" />
              </h5>
            </div>
            <ul
              className="list-group list-group-flush collapse"
              id="collapseTwo"
              data-parent="#accordion"
            >
              <li className="yk-list-group text-center text-md-left">
                <a
                  className="yk-list-group-hover"
                  href="https://www.ywaymal.com/localnews"
                  style={{ color: 'black' }}
                >
                  Local News
                </a>
              </li>
              <li className="yk-list-group yk-list-group_hover text-center text-md-left">
                <a
                  className="yk-list-group-hover"
                  href="https://www.ywaymal.com/globalnews"
                  style={{ color: 'black' }}
                >
                  International News
                </a>
              </li>
            </ul>
          </li>

          <li className="yk-list-group text-center text-md-left">
            <div className="w-100 justify-content-between">
              <h5
                className="mb-1 text-center text-md-left yk-title-text"
                data-toggle="collapse"
                href="#collapseThree"
              >
                Taxes &nbsp; &nbsp; &nbsp;&nbsp;
                <span className="fa fa-chevron-circle-down" aria-hidden="true" />
              </h5>
            </div>
            <ul
              className="list-group list-group-flush collapse"
              id="collapseThree"
              data-parent="#accordion"
            >
              <li className="yk-list-group text-center text-md-left">
                <a
                  href="http://taxsummaries.pwc.com/ID/Myanmar-Individual-Taxes-on-personal-income"
                  style={{ color: 'black' }}
                >
                  Commercial Tax
                </a>
              </li>
              <li className="yk-list-group text-center text-md-left">Income Tax</li>
            </ul>
          </li>

          <br />
          <br />

          <li className="yk-list-group text-center text-md-left">
            <div className="w-100 justify-content-between">
              <h5 className="mb-1 text-center text-md-left yk-title-text">
                Terms Of Use <br />
                Privacy Policy
              </h5>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Categories;
