import React from 'react'
import './footer.css'
import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import { Link } from 'react-router-dom'
import { CiInstagram, CiTwitter, CiFacebook, CiYoutube } from "react-icons/ci";

import headchef from '../images/headchef.jpg'
import ourchef1 from '../images/ourchef1.jpg'
import ourchef2 from '../images/ourchef2.jpg'
import ourchef3 from '../images/ourchef3.jpg'
import ourchef4 from '../images/ourchef4.jpg'
import ourchef5 from '../images/ourchef5.jpg'
import ourchef6 from '../images/ourchef6.jpg'


const Footer = () => {
  return (
    <>
      <footer className='main-footer'>
        <Container>
          <Row className='main-footer-row'>
            <Col lg={6} xs={12} className='main-footer-col1'>
              <div>
                <h1 className='main-footer-head'>Delicious Delights</h1>
              </div>

              <div>
                <Link to='/' className='main-footer-home'>Home  | </Link>
                <Link to='/recipe' className='main-footer-home'> Categories | </Link>
                <Link to='/ourchefs' className='main-footer-home'>Our Chefs  | </Link>
                <Link to='/aboutus' className='main-footer-home'> About Us  | </Link>
                <Link to='/contactus' className='main-footer-home'>Contact Us</Link>
              </div>

              <div>
                <p className='main-footer-paraone'>" Explore different recipes, Explore different taste buds "</p>
              </div>
            </Col>


            {/* second col ---> */}

            <Col lg={6} xs={12} className='main-footer-col2'>
              <div>
                <h1 className='main-footer-div'>Connect With Us</h1>
              </div>

              <div className='main-footer-div2'>
                <p className='main-footer-icon1'><CiInstagram /></p>
                <p className='main-footer-icon2'>< CiTwitter /></p>
                <p className='main-footer-icon2'><CiFacebook /></p>
                <p className='main-footer-icon2'><CiYoutube /></p>
              </div>

              <div className='main-footer-more-flex'><h5 className='main-footer-more'>More About Our Chefs</h5></div>
              <div className='main-footer-photo'>
                <div className='main-footer-imagediv'><img alt='' src={headchef} className='cheff' /></div>
                <div className='main-footer-imagediv1'><img alt='' src={ourchef1} className='cheff' /></div>
                <div className='main-footer-imagediv1'><img alt='' src={ourchef2} className='cheff' /></div>
                <div className='main-footer-imagediv1'><img alt='' src={ourchef3} className='cheff' /></div>

              </div>
              <div className='main-footer-photo1'>
                <div className='main-footer-imagediv'><img alt='' src={ourchef4} className='cheff' /></div>
                <div className='main-footer-imagediv1'><img alt='' src={ourchef5} className='cheff' /></div>
                <div className='main-footer-imagediv1'><img alt='' src={ourchef6} className='cheff' /></div>
              </div>
            </Col>
          </Row>
          <hr></hr>
          <div>
            <p className='main-footer-paratwo'> Copyright @2024 Delicious Delights All rights reserved.</p>
          </div>
        </Container>

      </footer>
    </>
  )
}

export default Footer