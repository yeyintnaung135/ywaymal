import React from "react";
import "../css/login.css";

import FacebookLogin from "react-facebook-login";
import {checkauth} from '../helpers/checkauth'

import axios from 'axios';
import apiurl from '../helpers/apiurl'

//this is login component

class Login extends React.Component {
    constructor(props) {
        super(props);
    }
    componentWillMount() {
        checkauth();
    }

    PostData(uri, userData) {
        let BaseURL = apiurl+'/api/';

        //let BaseURL = 'http://localhost/socialapi/';
        return axios({
            method: 'post',
            url: BaseURL + uri,
            data: {
                userData
            }, headers: {
                'Access-Control-Allow-Origin': "*",
            }
        })
            .then(res => {

                // store token and status in client
                                                localStorage.setItem('logintoken', res.data.token)

                localStorage.setItem('loginstatus', 'yes')
                if (localStorage.getItem('loginstatus') == 'yes') {
                    if(localStorage.getItem('request_link') !== null){
                        return window.location.assign(localStorage.getItem('request_link'))

                    }else{
                        return window.location.assign('home')

                    }
                }

            })
    }

    Singup(res, type) {

        //this function is to store data in server
        var Datatopost;

        if (type === 'facebook') {
            Datatopost = {
                //retrieve data from facebook response
                name: res.name,
                provider: type,
                email: res.email,
                provider_user_id: res.userID,
                token: res.accessToken,
                profile_picture: res.picture.data.url
            };

            if (Datatopost) {
                // if retrieve data is not empty

                this.PostData('viewer_register', Datatopost);
            }
        }
    }

    responseFacebook = (response) => {
                // this is facebook callback function
        //and then i call many function to store data to server and get token
                this.Singup(response, 'facebook');
    }
    render() {
        return (
            <div className="flex-center position-ref full-height">
               <div className="content">
                    <div>
                        <div className="m-b-md">
                            <img src={process.env.PUBLIC_URL + "/images/logo/faef.png"} style={{width: "50%"}}/>
                        </div>
                    </div>
                    <br/>
                    <FacebookLogin
                    appId="413223529303378"
                    autoLoad={false}
                    fields="name,email,picture"
                    callback={this.responseFacebook}/>
                    <br/><br/>
                </div>


            </div>
        )


    }
}

export default Login