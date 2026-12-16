import React from 'react';
import './App.css';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import ScrollToTop from 'react-router-scroll-top';

import Threeminsvideos from './components/threeminsvideos';
import Oneminvideo from './components/oneminvideos';
import Login from './components/login';
import Categories from './components/Categories';
import Homepage from './components/homepage';
import Footerpage from './components/footerpage';
import Aboutus from './components/Aboutus';
import Sliderdetail from './components/Sliderdetail';
import Newsdetail from './components/Newsdetail';
import Videodetail from './components/videodetail';
import Localnews from './components/localnews';
import Globalnews from './components/globalnews';
import Searchresult from './components/Searchresult';
import { initUiEffects } from './helpers/initUiEffects';

class Root extends React.Component {
  componentDidMount() {
    initUiEffects();
  }

  render() {
    return (
      <Router>
        <ScrollToTop>
          <Switch>
            <Route exact path="/" component={Homepage} />
            <Route exact path="/login" component={Login} />
            <Route exact path="/categories" component={Categories} />
            <Route exact path="/threeminsvideos" component={Threeminsvideos} />
            <Route exact path="/oneminvideo" component={Oneminvideo} />
            <Route exact path="/localnews" component={Localnews} />
            <Route exact path="/globalnews" component={Globalnews} />
            <Route exact path="/About_us" component={Aboutus} />
            <Route exact path="/slider_detail" component={Sliderdetail} />
            <Route exact path="/news_detail" component={Newsdetail} />
            <Route exact path="/home" component={Homepage} />
            <Route exact path="/footer" component={Footerpage} />
            <Route
              path="/search_result/:cities_id/:cons_id/:con_numbers_id/:name/"
              component={Searchresult}
            />
            <Route component={Videodetail} />
          </Switch>
        </ScrollToTop>
      </Router>
    );
  }
}

export default Root;
