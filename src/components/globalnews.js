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
import Footerpage from "./footerpage";
import apiurl from "../helpers/apiurl";
import axios from "axios";
import { Link } from "react-router-dom";
import EllipsisText from "react-ellipsis-text";

function Globalnews() {
  const [videos, setVideos] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const todosPerPage = 12;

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
      url: apiurl + "/api/globalnews",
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

  function handleClick(event) {
    setCurrentPage(event.target.id);
  }

  const indexOfLastTodo = currentPage * todosPerPage;
  const indexOfFirstTodo = indexOfLastTodo - todosPerPage;
  const currentTodos = videos.slice(indexOfFirstTodo, indexOfLastTodo);

  const renderTodos = currentTodos.map((todo) => (
    <div
      className="mb-5 col-12 col-sm-6 col-lg-4 pl-2"
      id="toscroll"
      key={todo.id}
    >
      <div
        className="text mt-3 row  no-gutters"
        style={{ padding: "0px", display: "block" }}
      >
        <div
          className="text-center"
          style={{
            clear: "both",
            fontSize: "14px",
            color: "rgb(148, 143, 143)",
            fontWeight: "bold",
          }}
        >
          {todo.description !== null ? (
            <Link
              to={{
                pathname: "/news_detail",
                search: "?news_id=" + todo.id,
              }}
            >
              <div className="row mt-4 mt-sm-4 mt-md-0">
                <div className="col-6 col-md-12 ">
                  <img
                    src={apiurl + "/backend/admin/news/" + todo.file}
                    alt=""
                    className="align-self-start mr-3"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="col-6 col-md-12 ">
                  <p
                    style={{
                      fontSize: "14px",
                      fontWeight: "bold",
                      color: "#666666",
                      wordWrap: "break-word",
                    }}
                  >
                    <EllipsisText text={todo.title} length={"30"} />
                  </p>
                  <p style={{ fontSize: "14px", color: "#ffbc42" }}>
                    Date:{todo.created_at}
                  </p>
                </div>
              </div>
            </Link>
          ) : (
            <a href={todo.link}>
              <div className="row mt-4 mt-sm-4 mt-md-0">
                <div className="col-6 col-md-12 col-lg-12">
                  <img
                    src={apiurl + "/backend/admin/news/" + todo.file}
                    alt=""
                    className="align-self-start mr-3"
                    style={{ width: "100%" }}
                  />
                </div>
                <div className="col-6 col-md-12 col-lg-12">
                  <p
                    style={{
                      fontSize: "14px",
                      fontWeight: "bold",
                      color: "#666666",
                    }}
                  >
                    <EllipsisText text={todo.title} length={"30"} />
                  </p>
                  <p style={{ fontSize: "14px", color: "#ffbc42" }}>
                    Date:{todo.created_at}
                  </p>
                </div>
              </div>
            </a>
          )}
        </div>
        <div className="meta mb-2 sm-12 d-flex justify-content-center " />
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
          <div className="col-sm-12">
            <div className="col-md-12 pt-0 " style={{ textAlign: "center" }}>
              <h5 className="yk-title-text" style={{ textAlign: "center" }}>
                Global News{" "}
              </h5>
            </div>
            <div className="row no-gutters">{renderTodos}</div>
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

export default Globalnews;