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
class Sliderdetail extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            slider: '',

        }
        let search = new URLSearchParams(window.location.search);
        this.getnewsdetail = this.getnewsdetail.bind(this);

        this.slider_id=search.get('slider_id');
    }
    componentWillMount() {
        window.scrollTo(0, 0);
        this.getnewsdetail();
    }

    getnewsdetail() {

        return axios({
            method: 'post',
            url: apiurl+'/api/getsliderdetail/'+this.slider_id,
            data: {
                token: 'feef'
            }, headers: {
                'Authorization': 'Bearer ' + localStorage.getItem('logintoken')
            }
        })
            .then(res => {
                                this.setState({slider: res.data})
                                localStorage.setItem('slide_video',this.state.slider.videos)
                                //this is because we need to html5 player unless this player restore from cache it is not good for new videos
                document.getElementById('to_reload_slide_src').src=apiurl+'/backend/admin/news/'+ this.state.slider.videos;
                document.getElementById('to_reload_slide').load();
                // localStorage.setItem('logintoken',res.data)

            })

    }

    componentDidMount() {
        window.scrollTo(0, 0);
        initUiEffects();
    }

    render() {
        return (
            <div>
                {/*header section*/}
                <Header_menu_cat  name={{ one : '',two : 'menu_active' ,three : ''}}/>
                <div className="row" style={{marginTop:'22px'}}>

                </div>
                {/*end header section*/}

                {/*body section*/}
                <div className="row no-gutters pb-4 pb-sm-4 pb-md-4 pb-lg-4 ml-2 mr-2 md-2 ml-md-4 mr-md-4">
                    {/*categories section*/}

                    <Categories/>
                    {/*end categories section*/}


                    {/*About Us Section*/}
                    <div className="col-sm-12 col-md-6 col-lg-8">

                        <div style={{paddingTop: '23p'}} class="mr-md-3 mr-md-3">
                            <video id="to_reload_slide" style={{width: '100%', height: '100%'}} controls>
                                <source id="to_reload_slide_src"
                                        src={apiurl+'/backend/admin/news/' +localStorage.getItem('slide_video')}
                                        type='video/mp4'/>
                                Your browser does not support the video tag.
                            </video>
                            <p >{this.state.slider.description} </p>
                            <p>Date:{this.state.slider.created_at} </p>
                            <br></br>
                        </div>
                        <div className="col-sm-12" style={{borderBottom: '2px solid #f1e6be'}}>&nbsp;</div>
                    </div>
                    {/*End About Us Section*/}


                    {/*top new and ads section*/}
                    <div className="col-12 col-sm-12 col-md-3 col-lg-2">
                        <Ads/>
                        <Topnews/>

                    </div>
                    {/*top new and ads section*/}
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

export default Sliderdetail;