import React from "react";
import "../css/open-iconic-bootstrap.min.css";
import "../css/animate.css";
import "../css/owl.carousel.min.css";
import "../css/owl.theme.default.min.css";
import "../css/magnific-popup.css";
import "../css/aos.css";
import "../css/ionicons.min.css";
import "../css/flaticon.css";
import "../css/icomoon.css";
import "../css/style.css";
import "../css/custom.css";
import Categories from "./Categories";
import Header_menu_cat from "./Header_menu_cat";
import Footerpage from "./footerpage";
import Topnews from "./topnews";
import apiurl from '../helpers/apiurl'

import axios from 'axios';
import { initUiEffects } from '../helpers/initUiEffects';
import Ads from "./Ads";


//this is create component with reactcomponent that is called stateful components
class Newsdetail extends React.Component {
    constructor(props,context) {
        super(props);
        this.state = {
            news_detail: '',

        }
        let search = new URLSearchParams(window.location.search);
        this.getnewsdetail = this.getnewsdetail.bind(this);

        this.news_id = search.get('news_id');
    }

    componentWillMount() {
        this.getnewsdetail();
    }

    getnewsdetail() {

        return axios({
            method: 'post',
            url: apiurl + '/api/getnewsdetail/' + this.news_id,
            data: {
                token: 'feef'
            }, headers: {
                'Authorization': 'Bearer ' + localStorage.getItem('logintoken')
            }
        })
            .then(res => {
                                this.setState({news_detail: res.data})
                                // this localstorage set is becuz we cannot bind this in ellispse react package
                localStorage.setItem('desc',this.state.news_detail.description)
                //end


            })

    }

    componentDidMount() {
        initUiEffects();
    }

    render() {

        return (
            <div>

                {/*header section*/}
                <Header_menu_cat name={{one: '', two: 'menu_active', three: ''}}/>
                <div className="row" style={{marginTop: '22px'}}>

                </div>
                {/*end header section*/}

                {/*body section*/}
                <div className="row no-gutters pb-4 pb-sm-4 pb-md-4 pb-lg-4 ml-2 mr-2 md-2 ml-md-4 mr-md-4">
                    {/*categories section*/}

                    <Categories/>
                    {/*end categories section*/}

                    {/*About Us Section*/}
                    <div className="col-sm-12 col-md-6 col-lg-8">
                        <div class="col-sm-12">

                            <div class="row no-guitters d-flex ">
                                <div class="col-sm-12" style={{paddingTop: '23p'}}>
                                    <div class="pb-md-5">
                                        <img class="d-block w-100"
                                             src={apiurl + '/backend/admin/news/' + this.state.news_detail.file}
                                             alt="First slide"
                                             style={{height: 'auto'}}/>
                                        <div class="col-12">
                                            <p class="yk-title-text-two mt-4">
                                                {this.state.news_detail.title}
                                            </p>
                                        </div>
                                        <p>{this.state.news_detail.description} </p>
                                        <div class="mic-info">
                                            Date:{this.state.news_detail.created_at} </div>

                                        <br></br>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-sm-12" style={{borderBottom: '2px solid #f1e6be'}}>&nbsp;</div>
                    </div>
                    {/*End About Us Section*/}


                    <div className="col-12 col-sm-12 col-md-2 col-lg-2">
                        <Ads/>
                        <Topnews/>

                    </div>
                </div>
                {/*body section*/}

                <section className="ftco-section">
                    <div className="container col-sm-6">


                    </div>
                </section>


                {/*footer section*/}
                <Footerpage/>
                {/*end footer section*/}

                <div id="ftco-loader" className="show fullscreen">
                    <svg className="circular" width="48px" height="48px">
                        <circle className="path-bg" cx="24" cy="24" r="22" fill="none" stroke-width="4"
                                stroke="#eeeeee"/>
                        <circle className="path" cx="24" cy="24" r="22" fill="none" stroke-width="4"
                                stroke-miterlimit="10"
                                stroke="#F96D00"/>
                    </svg>
                </div>
            </div>


        )
            ;
    }
}

export default Newsdetail;