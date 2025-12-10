import React from 'react';
import './aboutus.css';
import Footer from '../footer/Footer';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import aboutusimage1 from '../images/aboutusimage1.jpg'
import aboutusimage2 from '../images/aboutusimage2.jpg'
import aboutusimage3 from '../images/aboutusimage3.jpg'
import aboutusimage4 from '../images/aboutusimage4.jpg'


import { IoIosStar } from "react-icons/io";
import { IoIosStarHalf } from "react-icons/io";
const Aboutus = () => {
  return (
    <>

      <div className='main-about-background'>
        <div className='main-about-overlay'>
          <h1 className='main-about-head1'>About Us</h1>
        </div>
      </div>

      {/* main part ------> */}
      <Container className='main-about-container'>
        <Row>
          {/* 1 row ====> */}

          <Col lg={12} xs={12} className='main-about-col1'>
            <div className='main-about-col1-div'>
              <div className='underline-flex-div-new2'>
                <h1 className='main-about-col1-div-h1'>WELCOME !</h1>
                <div className='underline-new2'></div>
              </div>
              <p className='main-about-col1-div-p1'> At <span>Food Treats</span>, we believe that cooking should be as fun as a rollercoaster ride and as satisfying as a double cheeseburger on a Friday night!
                Our mission?<span> To turn your kitchen into a culinary playground</span>, where every recipe is an adventure waiting to happen.
              </p>
              <p className='main-about-col1-div-p2'>Our team led by culinary wizard <span>Arthur Goan</span>, we bring you the best of the best with a twist that’ll leave you craving more!
                So grab your spatula, put on your favorite apron, and join us on this wild journey through the world of flavors. Whether you’re a kitchen newbie or a seasoned pro, we promise you’ll find something here that’ll make you say, 'Wow, I actually made this!'.
              </p>
              <p className='main-about-col1-div-p3'>Get ready to unleash your inner chef and let the flavor <span>FIESTA BEGIN !!!!!</span></p>
            </div>
          </Col>

          {/* 2 row =====> */}
          <Col lg={4} xs={4} className='main-about-col2'>
            <div className='main-about-col2-div'>
              <h1 className='main-about-col2-div-h1'>10,000+</h1>
              <p className='main-about-col2-div-p' >Happy Customers</p>
            </div>
          </Col>


          <Col lg={4} xs={4}  className='main-about-col2'>
            <div className='main-about-col2-div'>
              <h1 className='main-about-col2-div-h1'>1,000+</h1>
              <p className='main-about-col2-div-p' >Tasty Recipes</p>
            </div>
          </Col>


          <Col lg={4} xs={4} className='main-about-col2'>
            <div className='main-about-col2-div'>
              <h1 className='main-about-col2-div-h1'>5</h1>
              <p className='main-about-col2-div-p' >Star Reviews</p>
            </div>
          </Col>

          {/* 3rd row ===> */}

          <Col lg={3} xs={12} className='main-about-col3'>
            <div className='demo-card'>
              <img alt='' src={aboutusimage1} className='demo-card-img' />
              <div className='demo-card-body'>
                <h1 class name className='demo-card-title'>pasto pizza</h1>
                <div className='demo-card-icon-flex'>
                  <IoIosStar />
                  <IoIosStar />
                  <IoIosStar />
                  <IoIosStar />
                  <IoIosStarHalf />
                </div>
              </div>
            </div>
          </Col>

          <Col lg={3} xs={12} className='main-about-col3'>
            <div className='demo-card'>
              <img alt='' src={aboutusimage2} className='demo-card-img' />
              <div className='demo-card-body'>
                <h1 class name className='demo-card-title'>hot dog</h1>
                <div className='demo-card-icon-flex'>
                  <IoIosStar />
                  <IoIosStar />
                  <IoIosStar />
                  <IoIosStar />
                  <IoIosStarHalf />
                </div>
              </div>
            </div>
          </Col>

          <Col lg={3} xs={12} className='main-about-col3'>
            <div className='demo-card'>
              <img alt='' src={aboutusimage3} className='demo-card-img' />
              <div className='demo-card-body'>
                <h1 class name className='demo-card-title'>vegetable sandwich</h1>
                <div className='demo-card-icon-flex'>
                  <IoIosStar />
                  <IoIosStar />
                  <IoIosStar />
                  <IoIosStar />
                  <IoIosStarHalf />
                </div>
              </div>
            </div>
          </Col>

          <Col lg={3} xs={12} className='main-about-col3'>
            <div className='demo-card'>
              <img alt='' src={aboutusimage4} className='demo-card-img' />
              <div className='demo-card-body'>
                <h1 class name className='demo-card-title'>chicken rolls</h1>
                <div className='demo-card-icon-flex'>
                  <IoIosStar />
                  <IoIosStar />
                  <IoIosStar />
                  <IoIosStar />
                  <IoIosStarHalf />
                </div>
              </div>
            </div>
          </Col>


          {/* 4th row ====> */}
          <div className='underline-flex-div-new222'>
            <h1 className='main-about-col4-head'>Reviews</h1>
            <div className='underline-new222'></div>
          </div>
          <Col lg={4} xs={12}   className='main-about-col4'>
            <div className='main-about-col4-div'>
              <p className='main-about-col4-para1'>" Food Treats has changed my life! I’m now a kitchen rockstar! "</p>
              <p className='main-about-col4-para2'> Gordon Flavortown</p>
              <div className='main-about-col4-icon'>
                <IoIosStar />
                <IoIosStar />
                <IoIosStar />
                <IoIosStar />
                <IoIosStar />
              </div>
            </div>
          </Col>


          <Col lg={4} xs={12} className='main-about-col4'>
            <div className='main-about-col4-div'>
              <p className='main-about-col4-para1'>" I never knew cooking could be this fun! "</p>
              <p className='main-about-col4-para2'> Samantha Spice</p>
              <div className='main-about-col4-icon'>
                <IoIosStar />
                <IoIosStar />
                <IoIosStar />
                <IoIosStar />
                <IoIosStar />
              </div>
            </div>
          </Col>

          <Col lg={4} xs={12} className='main-about-col4'>
            <div className='main-about-col4-div'>
              <p className='main-about-col4-para1'>" These recipes are pure magic! I’m obsessed! "</p>
              <p className='main-about-col4-para2'> Bobby Flavor</p>
              <div className='main-about-col4-icon'>
                <IoIosStar />
                <IoIosStar />
                <IoIosStar />
                <IoIosStar />
                <IoIosStar />
              </div>
            </div>
          </Col>
        </Row>
      </Container>
      <Footer/>
    </>
  )
}

export default Aboutus