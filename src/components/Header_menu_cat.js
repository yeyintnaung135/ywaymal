import React from 'react';
// import "../css/open-iconic-bootstrap.min.css";
import "../css/animate.css";
import "../css/owl.carousel.min.css";
import "../css/owl.theme.default.min.css";
import "../css/magnific-popup.css";
import "../css/aos.css";
import "../css/ionicons.min.css";
// import "../css/bootstrap-datepicker.css";
import "../css/jquery.timepicker.css";
import "../css/flaticon.css";
import "../css/icomoon.css";
import "../css/style.css";
import axios from "axios";
import apiurl from "../helpers/apiurl";

class Header_menu_cat extends React.Component {
    constructor(props, context) {
        super(props, context);

        this.state = {
            cities: [],
            ssts: [],
            connumbers: [],
            cons: [],
            names: [],
        };
        this.handlesearch = this.handlesearch.bind(this);
        this.getwhencitychange = this.getwhencitychange.bind(this);
        this.getwhenconchange = this.getwhenconchange.bind(this);
        this.getnames = this.getnames.bind(this);
        this.getwhenstatechange = this.getwhenstatechange.bind(this);
        this.getwhenconnumberschange = this.getwhenconnumberschange.bind(this);


    }

    componentWillMount() {
        var id = '';
        this.getcities(id);
        this.getnames(id);
        this.getconnumbers(id);
        this.getcons(id);
        this.getstates(id);

        window.$(document).ready(function () {
            window.$(".uni").click(function () {
                window.$('.changeMe').css("font-family", "Masterpiece Uni Sans,Myanmar3");


                            });
            window.$(".zaw").click(function () {
                window.$('.changeMe').css("font-family", "Zawgyi-One");

                
            });
        })


    }


    //get cities
    getcities(id) {
        return axios({
            method: 'post',
            url: apiurl + '/api/getcities' + id,
            data: {
                token: localStorage.getItem('logintoken')
            }, headers: {
                'Authorization': 'Bearer ' + localStorage.getItem('logintoken')
            }
        })
            .then(res => {
                                this.setState({cities: res.data});
                                // localStorage.setItem('logintoken',res.data)
            })
            }

    //get cities
    //get staes
    getstates(id) {
        return axios({
            method: 'post',
            url: apiurl + '/api/getstates' + id,
            data: {
                token: localStorage.getItem('logintoken')
            }, headers: {
                'Authorization': 'Bearer ' + localStorage.getItem('logintoken')
            }
        })
            .then(res => {
                                this.setState({ssts: res.data});
                                // localStorage.setItem('logintoken',res.data)
            })
            }

    //get cities

    //get names
    getnames(id) {
        return axios({
            method: 'post',
            url: apiurl + '/api/getnames' + id,
            data: {
                token: localStorage.getItem('logintoken')
            }, headers: {
                'Authorization': 'Bearer ' + localStorage.getItem('logintoken')
            }
        })
            .then(res => {
                                this.setState({names: res.data});
                                // localStorage.setItem('logintoken',res.data)
            })
            }

    //get cities
    //get cities
    getconnumbers(id) {
                return axios({
            method: 'post',
            url: apiurl + '/api/getconnumbers' + id,
            data: {
                token: localStorage.getItem('logintoken')
            }, headers: {
                'Authorization': 'Bearer ' + localStorage.getItem('logintoken')
            }
        })
            .then(res => {
                                this.setState({connumbers: res.data});
                                // localStorage.setItem('logintoken',res.data)
            })
            }

    getcons(id) {
                return axios({
            method: 'post',
            url: apiurl + '/api/getcons' + id,
            data: {
                token: localStorage.getItem('logintoken')
            }, headers: {
                'Authorization': 'Bearer ' + localStorage.getItem('logintoken')
            }
        })
            .then(res => {
                                this.setState({cons: res.data});
                                // localStorage.setItem('logintoken',res.data)
            })
            }

    getwhencitychange(){
                if(this.refs.cities.value !== 'none'){
            if(this.refs.cities.value.includes('c')){
                return axios({
                    method: 'post',
                    url: apiurl + '/api/getwhilecityselected',
                    data: {
                        cid: this.refs.cities.value.substring(1),
                        sid:'empty',
                    }, headers: {
                        'Authorization': 'Bearer ' + localStorage.getItem('logintoken')
                    }
                })
                    .then(res => {
                                                this.setState({'cons':res.data.cons});
                        this.setState({'connumbers':res.data.con_numbers});
                        this.setState({'names':res.data.nn});
                        // localStorage.setItem('logintoken',res.data)
                    })
            }else{
                return axios({
                    method: 'post',
                    url: apiurl + '/api/getwhilecityselected',
                    data: {
                        cid: 'empty',
                        sid:this.refs.cities.value.substring(1),
                    }, headers: {
                        'Authorization': 'Bearer ' + localStorage.getItem('logintoken')
                    }
                })
                    .then(res => {
                                                this.setState({'cons':res.data.cons});
                        this.setState({'connumbers':res.data.con_numbers});
                        this.setState({'names':res.data.nn});
                        // localStorage.setItem('logintoken',res.data)
                    })            }
            }
           else{
            var id='';
            this.getcities(id);
            this.getconnumbers(id);
            this.getcons(id);
            this.getnames(id);
            this.getstates(id);

        }

    }


    getwhenstatechange() {
                if (this.refs.states.value !== 'none') {
            return axios({
                method: 'post',
                url: apiurl + '/api/getwhilecityselected',
                data: {
                    cid: 'empty',
                    sid: this.refs.states.value,
                }, headers: {
                    'Authorization': 'Bearer ' + localStorage.getItem('logintoken')
                }
            })
                .then(res => {
                                                            this.refs.cities.value = 'none';

                    this.setState({'cons': res.data.cons});
                    var id = '';
                    this.getcities(id);
                    this.setState({'connumbers': res.data.con_numbers});
                    this.setState({'names': res.data.nn});
                    // localStorage.setItem('logintoken',res.data)
                })
        } else {
            let id = '';
            this.getcities(id);
            this.getconnumbers(id);
            this.getcons(id);
            this.getnames(id);
            this.getstates(id);

        }

    }

    getwhenconnumberschange() {
                if (this.refs.connumbers.value !== 'none') {
            return axios({
                method: 'post',
                url: apiurl + '/api/getwhenconnumberschange',
                data: {
                    cnid: this.refs.connumbers.value
                }, headers: {
                    'Authorization': 'Bearer ' + localStorage.getItem('logintoken')
                }
            })
                .then(res => {
                                        this.setState({'cons': res.data.cons});
                    this.setState({'names': res.data.nn});

                    // localStorage.setItem('logintoken',res.data)
                })
        } else {
            let id = '';
            this.getcities(id);
            this.getcons(id);
            this.getnames(id);
            this.getstates(id);


        }

    }

    getwhenconchange() {
                if (this.refs.cons.value !== 'none') {
            return axios({
                method: 'post',
                url: apiurl + '/api/getwhenconchange',
                data: {
                    conid: this.refs.cons.value
                }, headers: {
                    'Authorization': 'Bearer ' + localStorage.getItem('logintoken')
                }
            })
                .then(res => {
                                        this.setState({'names': res.data.nn});

                    // localStorage.setItem('logintoken',res.data)
                })
        } else {
            let id = '';
            this.getcities(id);
            this.getcons(id);
            this.getnames(id);
            this.getstates(id);


        }
            }

    handlesearch() {
                                        return window.location.assign('https://www.ywaymal.com/search_result/' + this.refs.cities.value + '/' + this.refs.cons.value + '/' + this.refs.connumbers.value + '/' + this.refs.names.value + '/')
    }

    //get cities

    render() {
        return (

            <div class="row pb-4 pb-sm-4 pb-md-4 pb-lg-4" style={{borderBottom: '3px solid #a6263912'}}>


                <div class="col-sm-12 col-md-2 mt-sm-4" style={{display: 'inline'}}>
                    <img src={process.env.PUBLIC_URL + '/images/logo/faef.png'}

                         style={{width: '100%'}}/>
                    {/*<h1 style={{marginTop:'33px'}}>*/}
                    {/*<span style={{color:'#7f7f7f'}}>Yway</span><span*/}
                    {/*style={{color:'#dc3545'}}> Mal</span>*/}

                    {/*</h1>*/}
                </div>
                <br></br>
                <div class="col-sm-12 col-md-10">
                    {/*menu*/}

                    <div class="col-sm-12 ">
                        <div class="row">
                            <div
                                class="pb-2 pt-2 col-md-6 d-flex justify-content-center justify-content-xs-end  justify-content-md-end">
                                <button class={"btn uni btn-sm btn-danger float-sm-none "}
                                        style={{color: 'rgb(220, 168, 63)', background: 'white'}}
                                >
                                    <span class="fa fa-info-circle"></span>&nbsp;&nbsp;

                                    Unicode
                                </button>
                                &nbsp;
                                <button class={"btn zaw btn-sm btn-danger float-sm-none "}
                                        style={{color: 'rgb(220, 168, 63)', background: 'white'}}
                                >
                                    <span class="fa fa-info-circle"></span>&nbsp;&nbsp;

                                    Zawgyi &nbsp;</button>
                                &nbsp;
                            </div>
                            <div
                                class="pt-sm-2 col-md-6 d-flex justify-content-center justify-content-xs-end  justify-content-md-end">
                                <div class=" ">
                                    <a href="https://www.ywaymal.com/home"
                                       class={"btn btn-sm btn-danger float-sm-none yk-background"}
                                       style={{color: 'white'}}
                                    >
                                        <span class="fa fa-home"></span>&nbsp;&nbsp;

                                        Home</a>
                                    &nbsp;
                                    <a href="https://www.ywaymal.com/about_us"
                                       class={"btn  btn-sm  btn-danger yk-background"}
                                       style={{color: 'white'}}
                                    >
                                        <span class="fa fa-info-circle"></span>&nbsp;&nbsp;

                                        About &nbsp;</a>
                                    &nbsp;

                                    <a href="https://www.ywaymal.com/contact_us"
                                       class={"btn  btn-sm  btn-danger yk-background"}
                                       style={{color: 'white'}}
                                    >
                                        <span class="fa fa-phone"></span>&nbsp;&nbsp;

                                        Contact&nbsp;</a>
                                </div>

                            </div>
                        </div>
                    </div>

                    {/*menu*/}
                    <div class="row">&nbsp;</div>
                    <div class="row ml-2 mr-2  ml-md-3 mr-md-3">

                        <div style={{width: '100%'}}>
                            <div class="form-row">
                                <div class="col-6 col-sm-4 col-lg-2 mt-3 mt-md-0">
                                    <select ref='cities' onChange={this.getwhencitychange}
                                            class="btn btn-lg btn-danger input-lg yk-background" id="sel1" style={{
                                        width: '100%', fontSize: '13px',
                                        fontWeight: 'bolder'
                                    }} required={'required'}>
                                        <option value="none">
                                            Regions/States/Townships&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</option>
                                        {this.state.cities.map((value) => {
                                            // zawgyi error
                                            return (
                                                <option className="changeMe" value={value.cors+value.id}>{value.name}</option>
                                            )
                                        })}
                                    </select>
                                </div>
                                <div class="col-6 col-sm-4 col-lg-2 mt-3 mt-md-0">

                                    <select ref="connumbers" onChange={this.getwhenconnumberschange}
                                            class="select3 btn btn-lg btn-danger input-lg yk-background" id="sel1" style={{
                                        width: '100%', fontSize: '13px',
                                        fontWeight: 'bolder'
                                    }} required={'required'}>
                                        <option value="none">Constituencies
                                            no. &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;    </option>

                                        {this.state.connumbers.map((value) => {
                                            return (
                                                <option value={value.id}>{value.number} {value.cities}</option>
                                            )

                                        })}
                                    </select>
                                </div>
                                <div class="col-6 col-sm-4 col-lg-2 mt-3 mt-md-0">

                                    <select class="btn btn-lg btn-danger input-lg yk-background" ref="cons" id="sel1"
                                            onChange={this.getwhenconchange} style={{
                                        width: '100%', fontSize: '13px',
                                        fontWeight: 'bolder'
                                    }} required={'required'}>
                                        <option value="none">
                                            Constituencies  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</option>
                                        {this.state.cons.map((value) => {
                                            return (
                                                <option
                                                    value={value.id}>{value.name} {value.number} {value.cities} </option>
                                            )

                                        })}
                                    </select>
                                </div>
                                <div class="col-6 col-sm-4 col-lg-2 mt-3 mt-lg-0">
                                    <select class="btn btn-lg btn-danger input-lg yk-background" ref="names" id="sel1"
                                            style={{
                                                width: '100%', fontSize: '13px',
                                                fontWeight: 'bolder'
                                            }} required={'required'}>
                                        <option value="none">
                                            Names/Parties &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</option>
                                        {this.state.names.map((value) => {
                                            return (
                                                <option value={value.id}>{value.name}</option>
                                            )

                                        })}
                                    </select>
                                </div>
                                <div class="col-6 col-sm-2 col-lg-2 mt-3 mt-lg-0">
                                    <button class="btn btn-danger " onClick={this.handlesearch}
                                            style={{
                                                color: '#dca83f',
                                                background: 'white',
                                                width: '100%',
                                                height: '87%'
                                            }}><span
                                        class="fa fa-search"></span> Search
                                    </button>
                                </div>

                            </div>
                        </div>

                    </div>


                </div>
                {/*menu*/}

            </div>
        )
    }


}

export default Header_menu_cat