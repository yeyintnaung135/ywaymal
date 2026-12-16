import React, { useState, useEffect, useRef } from "react";
import "../css/animate.css";
import "../css/owl.carousel.min.css";
import "../css/owl.theme.default.min.css";
import "../css/magnific-popup.css";
import "../css/aos.css";
import "../css/ionicons.min.css";
import "../css/jquery.timepicker.css";
import "../css/flaticon.css";
import "../css/icomoon.css";
import "../css/style.css";
import axios from "axios";
import apiurl from "../helpers/apiurl";

function Header_menu_cat() {
  const [cities, setCities] = useState([]);
  const [ssts, setSsts] = useState([]);
  const [connumbers, setConnumbers] = useState([]);
  const [cons, setCons] = useState([]);
  const [names, setNames] = useState([]);

  const citiesRef = useRef(null);
  const connumbersRef = useRef(null);
  const consRef = useRef(null);
  const namesRef = useRef(null);
  const statesRef = useRef(null);

  function getcities(id) {
    return axios({
      method: "post",
      url: apiurl + "/api/getcities" + id,
      data: {
        token: localStorage.getItem("logintoken"),
      },
      headers: {
        Authorization: "Bearer " + localStorage.getItem("logintoken"),
      },
    }).then((res) => {
      setCities(res.data);
    });
  }

  function getstates(id) {
    return axios({
      method: "post",
      url: apiurl + "/api/getstates" + id,
      data: {
        token: localStorage.getItem("logintoken"),
      },
      headers: {
        Authorization: "Bearer " + localStorage.getItem("logintoken"),
      },
    }).then((res) => {
      setSsts(res.data);
    });
  }

  function getnames(id) {
    return axios({
      method: "post",
      url: apiurl + "/api/getnames" + id,
      data: {
        token: localStorage.getItem("logintoken"),
      },
      headers: {
        Authorization: "Bearer " + localStorage.getItem("logintoken"),
      },
    }).then((res) => {
      setNames(res.data);
    });
  }

  function getconnumbers(id) {
    return axios({
      method: "post",
      url: apiurl + "/api/getconnumbers" + id,
      data: {
        token: localStorage.getItem("logintoken"),
      },
      headers: {
        Authorization: "Bearer " + localStorage.getItem("logintoken"),
      },
    }).then((res) => {
      setConnumbers(res.data);
    });
  }

  function getcons(id) {
    return axios({
      method: "post",
      url: apiurl + "/api/getcons" + id,
      data: {
        token: localStorage.getItem("logintoken"),
      },
      headers: {
        Authorization: "Bearer " + localStorage.getItem("logintoken"),
      },
    }).then((res) => {
      setCons(res.data);
    });
  }

  function getwhencitychange() {
    if (citiesRef.current.value !== "none") {
      if (citiesRef.current.value.includes("c")) {
        return axios({
          method: "post",
          url: apiurl + "/api/getwhilecityselected",
          data: {
            cid: citiesRef.current.value.substring(1),
            sid: "empty",
          },
          headers: {
            Authorization: "Bearer " + localStorage.getItem("logintoken"),
          },
        }).then((res) => {
          setCons(res.data.cons);
          setConnumbers(res.data.con_numbers);
          setNames(res.data.nn);
        });
      }
      return axios({
        method: "post",
        url: apiurl + "/api/getwhilecityselected",
        data: {
          cid: "empty",
          sid: citiesRef.current.value.substring(1),
        },
        headers: {
          Authorization: "Bearer " + localStorage.getItem("logintoken"),
        },
      }).then((res) => {
        setCons(res.data.cons);
        setConnumbers(res.data.con_numbers);
        setNames(res.data.nn);
      });
    }
    const id = "";
    getcities(id);
    getconnumbers(id);
    getcons(id);
    getnames(id);
    getstates(id);
  }

  function getwhenstatechange() {
    if (statesRef.current && statesRef.current.value !== "none") {
      return axios({
        method: "post",
        url: apiurl + "/api/getwhilecityselected",
        data: {
          cid: "empty",
          sid: statesRef.current.value,
        },
        headers: {
          Authorization: "Bearer " + localStorage.getItem("logintoken"),
        },
      }).then((res) => {
        if (citiesRef.current) {
          citiesRef.current.value = "none";
        }
        setCons(res.data.cons);
        const id = "";
        getcities(id);
        setConnumbers(res.data.con_numbers);
        setNames(res.data.nn);
      });
    }
    const id = "";
    getcities(id);
    getconnumbers(id);
    getcons(id);
    getnames(id);
    getstates(id);
  }

  function getwhenconnumberschange() {
    if (connumbersRef.current.value !== "none") {
      return axios({
        method: "post",
        url: apiurl + "/api/getwhenconnumberschange",
        data: {
          cnid: connumbersRef.current.value,
        },
        headers: {
          Authorization: "Bearer " + localStorage.getItem("logintoken"),
        },
      }).then((res) => {
        setCons(res.data.cons);
        setNames(res.data.nn);
      });
    }
    const id = "";
    getcities(id);
    getcons(id);
    getnames(id);
    getstates(id);
  }

  function getwhenconchange() {
    if (consRef.current.value !== "none") {
      return axios({
        method: "post",
        url: apiurl + "/api/getwhenconchange",
        data: {
          conid: consRef.current.value,
        },
        headers: {
          Authorization: "Bearer " + localStorage.getItem("logintoken"),
        },
      }).then((res) => {
        setNames(res.data.nn);
      });
    }
    const id = "";
    getcities(id);
    getcons(id);
    getnames(id);
    getstates(id);
  }

  function handlesearch() {
    return window.location.assign(
      "https://www.ywaymal.com/search_result/" +
        citiesRef.current.value +
        "/" +
        consRef.current.value +
        "/" +
        connumbersRef.current.value +
        "/" +
        namesRef.current.value +
        "/"
    );
  }

  useEffect(() => {
    const id = "";
    getcities(id);
    getnames(id);
    getconnumbers(id);
    getcons(id);
    getstates(id);

    window.$(document).ready(function () {
      window.$(".uni").click(function () {
        window
          .$(".changeMe")
          .css("font-family", "Masterpiece Uni Sans,Myanmar3");
      });
      window.$(".zaw").click(function () {
        window.$(".changeMe").css("font-family", "Zawgyi-One");
      });
    });
  }, []);

  return (
    <div
      className="row pb-4 pb-sm-4 pb-md-4 pb-lg-4"
      style={{ borderBottom: "3px solid #a6263912" }}
    >
      <div className="col-sm-12 col-md-2 mt-sm-4" style={{ display: "inline" }}>
        <img
          src={process.env.PUBLIC_URL + "/images/logo/faef.png"}
          alt=""
          style={{ width: "100%" }}
        />
      </div>
      <br />
      <div className="col-sm-12 col-md-10">
        <div className="col-sm-12 ">
          <div className="row">
            <div className="pb-2 pt-2 col-md-6 d-flex justify-content-center justify-content-xs-end  justify-content-md-end">
              <button
                type="button"
                className={
                  "btn uni btn-sm btn-danger float-sm-none "
                }
                style={{ color: "rgb(220, 168, 63)", background: "white" }}
              >
                <span className="fa fa-info-circle" />
                &nbsp;&nbsp; Unicode
              </button>
              &nbsp;
              <button
                type="button"
                className={"btn zaw btn-sm btn-danger float-sm-none "}
                style={{ color: "rgb(220, 168, 63)", background: "white" }}
              >
                <span className="fa fa-info-circle" />
                &nbsp;&nbsp; Zawgyi &nbsp;
              </button>
              &nbsp;
            </div>
            <div className="pt-sm-2 col-md-6 d-flex justify-content-center justify-content-xs-end  justify-content-md-end">
              <div className=" ">
                <a
                  href="https://www.ywaymal.com/home"
                  className={
                    "btn btn-sm btn-danger float-sm-none yk-background"
                  }
                  style={{ color: "white" }}
                >
                  <span className="fa fa-home" />
                  &nbsp;&nbsp; Home
                </a>
                &nbsp;
                <a
                  href="https://www.ywaymal.com/about_us"
                  className={"btn  btn-sm  btn-danger yk-background"}
                  style={{ color: "white" }}
                >
                  <span className="fa fa-info-circle" />
                  &nbsp;&nbsp; About &nbsp;
                </a>
                &nbsp;
                <a
                  href="https://www.ywaymal.com/contact_us"
                  className={"btn  btn-sm  btn-danger yk-background"}
                  style={{ color: "white" }}
                >
                  <span className="fa fa-phone" />
                  &nbsp;&nbsp; Contact&nbsp;
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="row">&nbsp;</div>
        <div className="row ml-2 mr-2  ml-md-3 mr-md-3">
          <div style={{ width: "100%" }}>
            <div className="form-row">
              <div className="col-6 col-sm-4 col-lg-2 mt-3 mt-md-0">
                <select
                  ref={citiesRef}
                  onChange={getwhencitychange}
                  className="btn btn-lg btn-danger input-lg yk-background"
                  id="sel1"
                  style={{
                    width: "100%",
                    fontSize: "13px",
                    fontWeight: "bolder",
                  }}
                  required="required"
                >
                  <option value="none">
                    Regions/States/Townships&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  </option>
                  {cities.map((value) => (
                    <option
                      className="changeMe"
                      key={value.cors + value.id}
                      value={value.cors + value.id}
                    >
                      {value.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-6 col-sm-4 col-lg-2 mt-3 mt-md-0">
                <select
                  ref={connumbersRef}
                  onChange={getwhenconnumberschange}
                  className="select3 btn btn-lg btn-danger input-lg yk-background"
                  id="sel2"
                  style={{
                    width: "100%",
                    fontSize: "13px",
                    fontWeight: "bolder",
                  }}
                  required="required"
                >
                  <option value="none">
                    Constituencies no. &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  </option>
                  {connumbers.map((value) => (
                    <option key={value.id} value={value.id}>
                      {value.number} {value.cities}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-6 col-sm-4 col-lg-2 mt-3 mt-md-0">
                <select
                  className="btn btn-lg btn-danger input-lg yk-background"
                  ref={consRef}
                  id="sel3"
                  onChange={getwhenconchange}
                  style={{
                    width: "100%",
                    fontSize: "13px",
                    fontWeight: "bolder",
                  }}
                  required="required"
                >
                  <option value="none">
                    Constituencies &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  </option>
                  {cons.map((value) => (
                    <option key={value.id} value={value.id}>
                      {value.name} {value.number} {value.cities}{" "}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-6 col-sm-4 col-lg-2 mt-3 mt-lg-0">
                <select
                  className="btn btn-lg btn-danger input-lg yk-background"
                  ref={namesRef}
                  id="sel4"
                  style={{
                    width: "100%",
                    fontSize: "13px",
                    fontWeight: "bolder",
                  }}
                  required="required"
                >
                  <option value="none">
                    Names/Parties &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                  </option>
                  {names.map((value) => (
                    <option key={value.id} value={value.id}>
                      {value.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-6 col-sm-2 col-lg-2 mt-3 mt-lg-0">
                <button
                  type="button"
                  className="btn btn-danger "
                  onClick={handlesearch}
                  style={{
                    color: "#dca83f",
                    background: "white",
                    width: "100%",
                    height: "87%",
                  }}
                >
                  <span className="fa fa-search" /> Search
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header_menu_cat;