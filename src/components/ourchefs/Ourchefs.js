import React from 'react';
import './ourchefs.css';
import Footer from '../footer/Footer';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { GiCheckMark } from "react-icons/gi";

import head from '../images/headchef.jpg';
import chef1 from '../images/ourchef1.jpg';
import chef2 from '../images/ourchef2.jpg';
import chef3 from '../images/ourchef3.jpg';
import chef4 from '../images/ourchef4.jpg';
import chef5 from '../images/ourchef5.jpg';
import chef6 from '../images/ourchef6.jpg';

const Ourchefs = () => {
  return (
    <>
      <div className='main-chef-div'>
        <div className='main-chef-div-overlay'>
          <h1 className='main-chef-div-head'>our chefs</h1>
        </div>
      </div>

      <Container className='main-chef-container'>
        <Row>
          <div className='underline-flex-div-new22-chef'>
            < h1 className='main-chef-title'>head chef</h1>
            <div className='underline-new22-chef'></div>
          </div>

          <Col lg={5} className='main-chef-col1'>
            <div className='main-chef-col1-imgdiv'>
              <img alt='' src={head} className='main-chef-col1-img' />
            </div>

          </Col>

          <Col lg={7} className='main-chef-col1'>
            <div className='main-chef-col1-contentdiv'>
              <h1 className='main-chef-contentdiv-h1'>Arthur Gaon</h1>
              <p className='main-chef-contentdiv-p'>Head Chef</p>
              <div className='flex'>
                <p className='main-flex-content-p1'>Experts In  </p>
                <p className='main-flex-content-p2'><GiCheckMark className='icon-check' /> Lunch</p>
                <p className='main-flex-content-p2'><GiCheckMark className='icon-check' /> Dinner  </p>
                <p className='main-flex-content-p2'><GiCheckMark className='icon-check' /> Dessert </p>
              </div>

              <hr></hr>

              <p className='main-chef-content-paragraph'> " I started my journey in the kitchen as a dishwasher, slowly learning the ropes by watching the chefs around me. Over time, my passion for cooking grew, and I took every opportunity to learn, practice, and perfect my skills. I worked in several kitchens, learning different techniques and styles, and eventually earned my spot as a line cook. From there, I worked my way up, leading small teams and developing my own recipes. After years of hard work, dedication, and a love for food, I finally became a head chef. Now, I get to create dishes that not only taste great but also inspire others ."
              </p>
            </div>
          </Col>

          <div className='underline-flex-div-team'>
            < h1 className='main-chef-title2'>chef team</h1>
            <div className='underline-new22-team'></div>
          </div>

          <Col lg={3} className='main-chef-col2'>
            <div className='main-chef-col2-div'>
              <div className='main-chef-col2-div-image'>
                <img alt='' src={chef1} className='chef1-image' />
              </div>
              <div>
                <h1 className='chef-name'>Julia Shumway</h1>
                <p className='chef-position'>Executive Chef</p>
              </div>
            </div>
          </Col>

          <Col lg={3} className='main-chef-col2'>
            <div className='main-chef-col2-div'>
              <div className='main-chef-col2-div-image'>
                <img alt='' src={chef2} className='chef1-image' />
              </div>
              <div>
                <h1 className='chef-name'>Nicola Baker</h1>
                <p className='chef-position'>Assistant Chef</p>
              </div>
            </div>
          </Col>

          <Col lg={3} className='main-chef-col2'>
            <div className='main-chef-col2-div'>
              <div className='main-chef-col2-div-image'>
                <img alt='' src={chef3} className='chef1-image' />
              </div>
              <div>
                <h1 className='chef-name'>Ashley Kohr</h1>
                <p className='chef-position'>Assistant Chef</p>
              </div>
            </div>
          </Col>

          <Col lg={3} className='main-chef-col2'>
            <div className='main-chef-col2-div'>
              <div className='main-chef-col2-div-image'>
                <img alt='' src={chef4} className='chef1-image' />
              </div>
              <div>
                <h1 className='chef-name'>Nicky Mendelson</h1>
                <p className='chef-position'>Executive Chef</p>
              </div>
            </div>
          </Col>

          <Col lg={3} className='main-chef-col3'>
            <div className='main-chef-col3-div'>
              <div className='main-chef-col2-div-image'>
                <img alt='' src={chef5} className='chef1-image' />
              </div>
              <div>
                <h1 className='chef-name'>Raul Violette</h1>
                <p className='chef-position'>Executive Chef</p>
              </div>
            </div>
          </Col>

          <Col lg={3} className='main-chef-col3'>
            <div className='main-chef-col3-div'>
              <div className='main-chef-col2-div-image'>
                <img alt='' src={chef6} className='chef1-image' />
              </div>
              <div>
                <h1 className='chef-name'>Erik Harriott</h1>
                <p className='chef-position'>Assistant Chef</p>
              </div>
            </div>
          </Col>

        </Row>
      </Container>

      <Footer />
    </>
  )
}

export default Ourchefs