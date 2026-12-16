import React, { useEffect } from 'react';
import '../css/login.css';
import FacebookLogin from 'react-facebook-login';
import { checkauth } from '../helpers/checkauth';
import axios from 'axios';
import apiurl from '../helpers/apiurl';

function Login() {
  useEffect(() => {
    checkauth();
  }, []);

  const postData = (uri, userData) => {
    return axios({
      method: 'post',
      url: apiurl + '/api/' + uri,
      data: { userData },
      headers: {
        'Access-Control-Allow-Origin': '*',
      },
    }).then((res) => {
      localStorage.setItem('logintoken', res.data.token);
      localStorage.setItem('loginstatus', 'yes');

      if (localStorage.getItem('request_link') !== null) {
        return window.location.assign(localStorage.getItem('request_link'));
      }
      return window.location.assign('home');
    });
  };

  const signup = (res, type) => {
    if (type !== 'facebook') {
      return;
    }

    const dataToPost = {
      name: res.name,
      provider: type,
      email: res.email,
      provider_user_id: res.userID,
      token: res.accessToken,
      profile_picture: res.picture.data.url,
    };

    postData('viewer_register', dataToPost);
  };

  const responseFacebook = (response) => {
    signup(response, 'facebook');
  };

  return (
    <div className="flex-center position-ref full-height">
      <div className="content">
        <div>
          <div className="m-b-md">
            <img
              src={process.env.PUBLIC_URL + '/images/logo/faef.png'}
              alt="YwayMal"
              style={{ width: '50%' }}
            />
          </div>
        </div>
        <br />
        <FacebookLogin
          appId="413223529303378"
          autoLoad={false}
          fields="name,email,picture"
          callback={responseFacebook}
        />
        <br />
        <br />
      </div>
    </div>
  );
}

export default Login;
