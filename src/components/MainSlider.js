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

import EllipsisText from "react-ellipsis-text";

import axios from "axios";
import apiurl from "../helpers/apiurl"
import {Link} from "react-router-dom";


class MainSlider extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            sliders: [],
            runslider: true,
        }

    }


    //willmouth method will fire firstly before render

    componentWillMount() {
        this.getslider();

    }

    //get data from server

    getslider() {
        return axios({
            method: 'post',
            url: apiurl + '/api/getsliders',
            data: {
                token: localStorage.getItem('logintoken')
            }, headers: {
                'Authorization': 'Bearer ' + localStorage.getItem('logintoken')
            }
        })
            .then(res => {
                
                this.setState({sliders: res.data})
                this.setState({runslider: false});
            });


    }
    render() {
        return (

            <div id="carouselExampleControls" class="carousel slide" data-ride="carousel">
                <div className="carousel-inner yk-car" style={{borderRadius: '5px'}}>
                    {this.state.sliders.map((item, key) => {
                            if (key === 0) {
                                return (
                                    <div className="carousel-item active" key={item.id}>
                                        <Link to={{pathname: "/slider_detail", search: "?slider_id=" + item.id}}>
                                        <img className="d-block w-100 yk-cc"
                                             src={apiurl + '/backend/admin/news/' + item.images}
                                             alt="First slide"
                                            />
                                        </Link>

                                        <Link className="btn btn-danger" style={{width: '100%', color: 'white'}}
                                              to={{pathname: "/slider_detail", search: "?slider_id=" + item.id}}>
                                            <EllipsisText text={item.description} length={"85"}/> </Link>
                                    </div>
                                )
                            }
                            else {
                                return (
                                    <div className="carousel-item" key={item.id}>
                                        <Link to={{pathname: "/slider_detail", search: "?slider_id=" + item.id}}>
                                        <img className="d-block w-100 yk-cc"
                                             src={apiurl + '/backend/admin/news/' + item.images}
                                             alt="First slide"
                                             />
                                        </Link>

                                        <Link className="btn btn-danger" style={{width: '100%', color: 'white'}}
                                              to={{pathname: "/slider_detail", search: "?slider_id=" + item.id}}>
                                            <EllipsisText text={item.description} length={"85"}/> </Link>
                                    </div>
                                )
                            }
                        }
                    )}
                </div>
                <a class="carousel-control-prev" href="#carouselExampleControls" role="button" data-slide="prev">
                    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span class="sr-only">Previous</span>
                </a>
                <a class="carousel-control-next" href="#carouselExampleControls" role="button" data-slide="next">
                    <span class="carousel-control-next-icon" aria-hidden="true"></span>
                    <span class="sr-only">Next</span>
                </a>
            </div>


        )
    }
}

export default MainSlider