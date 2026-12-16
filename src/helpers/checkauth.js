import axios from 'axios';
import apiurl from './apiurl';

export function checkauth() {
  if (localStorage.getItem('logintoken') == null) {
    return;
  }

  axios({
    method: 'post',
    url: apiurl + '/api/check_token',
    data: {
      token: 'feef',
    },
    headers: {
      Authorization: 'Bearer ' + localStorage.getItem('logintoken'),
    },
  }).then((res) => {
    localStorage.setItem('loginstatus', res.data);
    if (res.data == 'yes') {
      if (localStorage.getItem('request_link') !== null) {
        return window.location.assign(localStorage.getItem('request_link'));
      }
      return window.location.assign('home');
    }
  });
}
