import React, { useEffect, useRef, useState } from 'react';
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
import apiurl from '../helpers/apiurl';
import Categories from './Categories';
import Header_menu_cat from './Header_menu_cat';
import Footerpage from './footerpage';
import Topnews from './topnews';
import MetaTags from 'react-meta-tags';
import axios from 'axios';
import { redirecttologinifnotauth } from '../helpers/redirecttologinifnotauth';
import { initUiEffects } from '../helpers/initUiEffects';
import Ads from './Ads';

function Metatagsforshare({ title, description, image }) {
  return (
    <div className="wrapper">
      <MetaTags>
        <meta property="fb:app_id" content="413223529303378" />
        <meta property="og:url" content={window.location.href} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={image} />
      </MetaTags>
    </div>
  );
}

function Videodetail() {
  const [video, setVideo] = useState({});
  const [comments, setComments] = useState([]);
  const commentRef = useRef(null);
  const videoId = new URLSearchParams(window.location.search).get('id');

  useEffect(() => {
    axios({
      method: 'post',
      url: apiurl + '/api/getvideosbyid/' + videoId,
      data: { token: 'feef' },
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('logintoken'),
      },
    }).then((res) => {
      setVideo(res.data);
      localStorage.setItem('video_link', res.data.link);

      const source = document.getElementById('to_reload_src');
      const player = document.getElementById('to_reload');
      if (source && player) {
        source.src = apiurl + '/backend/admin/videos/' + res.data.link;
        player.load();
      }
    });

    axios({
      method: 'post',
      url: apiurl + '/api/getallcomments',
      data: { videos_id: videoId },
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('logintoken'),
      },
    }).then((res) => {
      setComments(res.data);
      window.scrollTo(0, 0);
    });

    initUiEffects();
  }, [videoId]);

  const handleDeleteComment = (currentVideoId, cmtId) => {
    return axios({
      method: 'post',
      url: apiurl + '/api/deletevideocomments',
      data: {
        cmt_id: cmtId,
        videos_id: currentVideoId,
      },
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('logintoken'),
      },
    }).then((res) => {
      if (res.data != 'deleted') {
        setComments(res.data);
        setVideo((prev) => ({
          ...prev,
          comments: prev.comments - 1,
        }));
      }
    });
  };

  const handleAddComment = (currentVideoId) => {
    redirecttologinifnotauth();

    if (!commentRef.current || commentRef.current.value === '') {
      return;
    }

    return axios({
      method: 'post',
      url: apiurl + '/api/addvideocomments',
      data: {
        videos_id: currentVideoId,
        comments: commentRef.current.value,
      },
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('logintoken'),
      },
    }).then((res) => {
      setComments((prev) => [res.data, ...prev]);
      commentRef.current.value = '';
      setVideo((prev) => ({
        ...prev,
        comments: prev.comments + 1,
      }));

      const scrollBox = document.getElementById('to_scroll_top');
      if (scrollBox) {
        scrollBox.scrollTo(0, 0);
      }
    });
  };

  const handleAddVote = (currentVideoId) => {
    redirecttologinifnotauth();

    return axios({
      method: 'post',
      url: apiurl + '/api/addvote',
      data: { videos_id: currentVideoId },
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('logintoken'),
      },
    }).then((res) => {
      if (res.data != 'already voted') {
        setVideo((prev) => ({
          ...prev,
          voted: 'yes',
          total_vote_count: res.data.total_vote_count,
        }));
      } else {
        setVideo((prev) => ({ ...prev, voted: 'yes' }));
      }
    });
  };

  const handleDeleteVote = (currentVideoId) => {
    return axios({
      method: 'post',
      url: apiurl + '/api/deletevote',
      data: { videos_id: currentVideoId },
      headers: {
        Authorization: 'Bearer ' + localStorage.getItem('logintoken'),
      },
    }).then((res) => {
      if (res.data != 'deleted') {
        setVideo((prev) => ({
          ...prev,
          voted: 'no',
          total_vote_count: res.data.total_vote_count,
        }));
      }
    });
  };

  const modeltohide = (id) => {
    const modal = document.getElementById('myModal' + id);
    if (!modal) {
      return;
    }
    modal.classList.remove('show');
    modal.classList.remove('fade');
    modal.style.display = 'none';
    modal.setAttribute('aria-modal', 'false');
  };

  const shareUrl =
    'https://' + window.location.host + '/video_detail?id=' + video.id;

  return (
    <div>
      <Metatagsforshare
        title={video.title}
        description={video.description}
        image={apiurl + '/backend/admin/videos/images/' + video.image}
      />
      <Header_menu_cat name={{ one: '', two: '', three: '' }} />
      <div className="row" style={{ marginTop: '22px' }} />

      <div className="row no-gutters pb-4 pb-sm-4 pb-md-4 pb-lg-4 ml-2 mr-2 md-2 ml-md-4 mr-md-4">
        <Categories />

        <div className="col-sm-12 col-md-6 col-lg-8">
          <div style={{ paddingTop: '23px' }} className="mr-md-3">
            <video id="to_reload" style={{ width: '100%', height: '100%' }} controls>
              <source
                id="to_reload_src"
                src={apiurl + '/backend/admin/videos/' + localStorage.getItem('video_link')}
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>

            <div className="d-flex justify-content-center">
              {video.voted === 'yes' ? (
                <a
                  onClick={() => handleDeleteVote(video.id)}
                  className="btn btn-sm btn-danger yk-background"
                  style={{ color: 'white' }}
                >
                  <span className="fa fa-thumbs-down" />
                  &nbsp;&nbsp;Unvote&nbsp;{video.total_vote_count}
                </a>
              ) : (
                <a
                  onClick={() => handleAddVote(video.id)}
                  className="btn btn-sm btn-danger yk-background"
                  style={{ color: 'white' }}
                >
                  <span className="fa fa-thumbs-up" />
                  &nbsp;&nbsp;Vote&nbsp;{video.total_vote_count}
                </a>
              )}
              &nbsp;&nbsp;
              <a
                href="contact_us"
                data-toggle="modal"
                data-target={'#myModal' + video.id}
                className="btn btn-sm btn-danger yk-background"
                style={{ color: 'white' }}
              >
                <span className="fa fa-share-alt" />
                &nbsp;&nbsp;Share&nbsp;
              </a>
              &nbsp;&nbsp;
              <a
                href="contact_us"
                className="btn btn-sm btn-danger yk-background"
                style={{ color: 'white' }}
              >
                <span className="fa fa-comments-o" />
                &nbsp;&nbsp;Comment&nbsp;{video.comments}
              </a>
            </div>

            <div className="col-12">
              <p className="yk-title-text-two mt-4">{video.title}</p>
            </div>
            <div className="col-12">
              <p>{video.description}</p>
            </div>
            <br />

            <div className="modal fade" id={'myModal' + video.id}>
              <div className="modal-dialog">
                <div className="modal-content">
                  <div className="modal-header">
                    <h4 className="modal-title">Share this video to facebook</h4>
                    <button type="button" className="close" data-dismiss="modal">
                      &times;
                    </button>
                  </div>
                  <div className="modal-body">
                    <div
                      className="fb-share-button btn btn-info"
                      onClick={() => modeltohide(video.id)}
                      style={{ color: 'white', background: '#3b5998' }}
                      data-href={shareUrl}
                      data-layout="button_count"
                      data-size="large"
                    >
                      <a
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => modeltohide(video.id)}
                        style={{ color: 'white', background: '#3b5998' }}
                        href={
                          'https://www.facebook.com/sharer/sharer.php?u=' +
                          encodeURIComponent(shareUrl) +
                          '&amp;src=sdkpreparse'
                        }
                        className="fb-xfbml-parse-ignore"
                      >
                        <span className="fa fa-facebook" /> Share on facebook{' '}
                        <span className="fa fa-share" />
                      </a>
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button type="button" className="btn btn-danger" data-dismiss="modal">
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-sm-12" style={{ borderBottom: '4px solid #f1e6be' }}>
            &nbsp;
          </div>
          <br />

          <div className="row no-gutters mr-md-3">
            <div className="panel panel-default widget col-sm-12">
              <div className="panel-heading">
                <span className="glyphicon glyphicon-comment" />
                <h4 className="yk-title-text">
                  Recent Comments{' '}
                  <span className="badge badge-pill badge-danger">{video.comments}</span>
                </h4>
              </div>
              <br />
              <div>
                <form>
                  <div className="form-group">
                    <label htmlFor="inputsm">Type Your Comment</label>
                    <textarea
                      ref={commentRef}
                      className="form-control input-sm"
                      id="inputsm"
                    />
                    <br />
                    <button
                      type="button"
                      onClick={() => handleAddComment(video.id)}
                      className="btn btn-danger float-right"
                    >
                      Submit
                    </button>
                  </div>
                </form>
              </div>
              <br />
              <div
                className="panel-body"
                id="to_scroll_top"
                style={{ maxHeight: '642px', height: 'auto', overflow: 'auto' }}
              >
                <ul className="list-group">
                  {comments.map((value) => (
                    <li
                      key={value.id}
                      className="list-group-item"
                      style={{ borderBottom: '1px solid black', marginBottom: '22px' }}
                    >
                      <div className="row">
                        <div className="col-sm-12 col-md-12 col-lg-2">
                          <img
                            src="http://placehold.it/80"
                            className="img-circle img-responsive"
                            alt=""
                          />
                        </div>
                        <div className="col-sm-10 col-md-10 col-lg-8">
                          <div>
                            <a
                              href="http://bootsnipp.com/BhaumikPatel/snippets/4ldn"
                              style={{ color: '#ffbc42', fontSize: '16px' }}
                            >
                              {value.me === 'yes' ? 'Your Comment' : 'Anonymously'}
                            </a>
                            <div className="mic-info">{value.created_at}</div>
                          </div>
                          <div className="comment-text" style={{ fontSize: '14px' }}>
                            {value.comments}
                          </div>
                        </div>
                        {value.me === 'yes' && (
                          <div className="col-sm-12 col-md-2 col-lg-2">
                            <button
                              type="button"
                              className="btn btn-danger btn-xs float-right"
                              title="Delete"
                              style={{ borderRadius: '22px' }}
                              onClick={() => handleDeleteComment(video.id, value.id)}
                            >
                              <span className="fa fa-trash" />
                            </button>
                          </div>
                        )}
                      </div>
                    </li>
                  ))}
                  <br />
                </ul>
              </div>
              <a href="#" className="btn btn-primary btn-sm btn-block" role="button">
                <span className="fa fa-refresh" /> More
              </a>
            </div>
          </div>
        </div>

        <div className="col-12 col-sm-12 col-md-3 col-lg-2">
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

export default Videodetail;
