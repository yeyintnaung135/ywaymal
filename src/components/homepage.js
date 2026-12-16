import React, { useState, useEffect } from "react";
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
import "../css/custom.css";
import Topnews from "./topnews";
import Categories from "./Categories";
import Ads from "./Ads";
import Header_menu_cat from "./Header_menu_cat";
import MainSlider from "./MainSlider";
import Footerpage from "./footerpage";
import apiurl from "../helpers/apiurl";
import axios from "axios";
import EllipsisText from "react-ellipsis-text";

function Homepage() {
  const [videos, setVideos] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const todosPerPage = 5;

  useEffect(() => {
    const timer = setTimeout(() => {
      window.$("#ftco-loader").removeClass("show");
    }, 3000);

    if (
      document.referrer.includes("video_detail") ||
      document.referrer.includes("news_detail")
    ) {
      if (!localStorage.getItem("firstLoad")) {
        localStorage.setItem("firstLoad", true);
        window.location.reload();
      } else {
        localStorage.removeItem("firstLoad");
      }
    }

    axios({
      method: "post",
      url: apiurl + "/api/getvideos",
      data: {
        token: localStorage.getItem("logintoken"),
      },
      headers: {
        Authorization: "Bearer " + localStorage.getItem("logintoken"),
      },
    }).then((res) => {
      setVideos(res.data);
    });

    return () => clearTimeout(timer);
  }, []);

  function handleVideoshow(event) {
    videos.map((value) => {
      if ("to_reload" + value.id != event.target.id) {
        if (document.getElementById("to_reload_src" + value.id) != null) {
          document.getElementById("to_reload" + value.id).pause();
        }
      }
      return null;
    });
  }

  function handleAddVote(curarrayid, videoid) {
    return axios({
      method: "post",
      url: apiurl + "/api/addvote",
      data: {
        videos_id: videoid,
      },
      headers: {
        Authorization: "Bearer " + localStorage.getItem("logintoken"),
      },
    }).then((res) => {
      if (res.data != "already voted") {
        const getcurarrayobjbyid = videos[curarrayid];
        getcurarrayobjbyid.voted = "yes";
        getcurarrayobjbyid.total_vote_count = res.data.total_vote_count;
        const getallvideosobjects = videos;
        getallvideosobjects[curarrayid] = getcurarrayobjbyid;
        setVideos(getallvideosobjects);
      }
    });
  }

  function handleDeleteVote(curarrayid, videoid) {
    return axios({
      method: "post",
      url: apiurl + "/api/deletevote",
      data: {
        videos_id: videoid,
      },
      headers: {
        Authorization: "Bearer " + localStorage.getItem("logintoken"),
      },
    }).then((res) => {
      if (res.data != "deleted") {
        const getcurarrayobjbyid = videos[curarrayid];
        getcurarrayobjbyid.voted = "no";
        getcurarrayobjbyid.total_vote_count = res.data.total_vote_count;
        const getallvideosobjects = videos;
        getallvideosobjects[curarrayid] = getcurarrayobjbyid;
        setVideos(getallvideosobjects);
      }
    });
  }

  function modeltohide(id) {
    document.getElementById("myModal" + id).classList.remove("show");
    document.getElementById("myModal" + id).classList.remove("fade");
    document.getElementById("myModal" + id).style.display = "none";
    document.getElementById("myModal" + id).setAttribute("aria-modal", "false");
  }

  function handleClick(event) {
    setCurrentPage(event.target.id);
    videos.map((todo) => {
      if (document.getElementById("to_reload_src" + todo.id) != null) {
        document.getElementById("to_reload_src" + todo.id).src =
          apiurl + "/backend/admin/videos/" + todo.link;
        document.getElementById("to_reload" + todo.id).load();
      }
      return null;
    });
  }

  function onclickplay(id) {
    return window.location.assign(
      "https://www.ywaymal.com/video_detail?id=" + id
    );
  }

  const indexOfLastTodo = currentPage * todosPerPage;
  const indexOfFirstTodo = indexOfLastTodo - todosPerPage;
  const currentTodos = videos.slice(indexOfFirstTodo, indexOfLastTodo);

  const renderTodos = currentTodos.map((todo) => (
    <div className="row mb-5 " id="toscroll" key={todo.id}>
      <div
        className="col-sm-12 col-md-12 col-xl-5 video-thumbnail"
        onClick={() => onclickplay(todo.id)}
      >
        <img
          className=""
          src={apiurl + "/backend/admin/videos/images/" + todo.image}
          alt=""
          style={{ width: "100%", height: "auto" }}
        />
        <div className="col-sm-12">
          <a href="#">{todo.created_at}</a>
        </div>
      </div>
      <div className="text mt-3  col-sm-12 col-xl-7" style={{ padding: "0px" }}>
        <div
          className="text-center"
          style={{
            fontSize: "18px",
            color: "black",
            fontWeight: "bold",
          }}
        >
          {todo.title}
        </div>
        <br />
        <div className="meta mb-2 sm-12">
          <div className="pr-sm-5">
            <p style={{ color: "black" }}>
              {todo.description !== "" ? (
                <EllipsisText text={todo.description} length={"85"} />
              ) : (
                <div>{todo.description}</div>
              )}
            </p>
            <br />
          </div>
        </div>
        <div className="meta mb-2 sm-12 d-flex justify-content-center " />
      </div>

      <div className="modal fade" id={"myModal" + todo.id}>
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
                onClick={() => modeltohide(todo.id)}
                style={{ color: "white !important", background: "#3b5998" }}
                data-href={
                  "https://" +
                  window.location.host +
                  "/video_detail?id=" +
                  todo.id
                }
                data-layout="button_count"
                data-size="large"
              >
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "white",
                    background: "#3b5998",
                  }}
                  href={
                    "https://www.facebook.com/sharer/sharer.php?u=" +
                    encodeURIComponent(
                      "https://" +
                        window.location.host +
                        "/video_detail?id=" +
                        todo.id
                    ) +
                    "&amp;src=sdkpreparse"
                  }
                  className="fb-xfbml-parse-ignore"
                >
                  <span className="fa fa-facebook" /> Share on facebook{" "}
                  <span className="fa fa-share" />
                </a>
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-danger"
                data-dismiss="modal"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  ));

  const pageNumbers = [];
  for (let i = 1; i <= Math.ceil(videos.length / todosPerPage); i++) {
    pageNumbers.push(i);
  }

  const renderPageNumbers = pageNumbers.map((number) => (
    <li
      style={{
        textAlign: "center",
        display: "inline-block",
        width: "40px",
        height: "40px",
        lineHeight: "40px",
        borderRadius: "50%",
        border: "1px solid #ffd637",
      }}
      key={number}
      id={number}
      onClick={handleClick}
    >
      {number}
    </li>
  ));

  return (
    <div>
      <Header_menu_cat name={{ one: "menu_active", two: "", three: "" }} />
      <div className="row" style={{ marginTop: "22px" }} />
      <div className="row no-gutters pb-4 pb-sm-4 pb-md-4 pb-lg-4 ml-2 mr-2 md-2 ml-md-4 mr-md-4">
        <Categories />
        <div className="col-sm-12 col-md-6 col-lg-8">
          <MainSlider />
          <div
            className="col-sm-12"
            style={{ borderBottom: "2px solid #f1e6be" }}
          >
            &nbsp;
          </div>
          <div className="col-sm-12">
            <div className="col-sm-12">&nbsp;</div>
            <div className="col-md-12" style={{ textAlign: "center" }}>
              <h5 className="mb-1 yk-title-text" style={{ textAlign: "center" }}>
                Videos{" "}
              </h5>
            </div>
            <div className="col-sm-12">&nbsp;</div>
            {renderTodos}
            <div className="row col-sm-12 mt-5">
              <div className="col text-center">
                <div className="block-27">
                  <ul>
                    <li>
                      <a href="#">&lt;</a>
                    </li>
                    {renderPageNumbers}
                    <li>
                      <a href="#">&gt;</a>
                    </li>
                  </ul>
                </div>
              </div>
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

export default Homepage;