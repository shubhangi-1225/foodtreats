import React from 'react';
import './recipe.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import image1 from '../images/category-chicken.jpg'
import image2 from '../images/category-pastanew.jpg'
import image3 from '../images/category-vegetarian.jpg'
import image4 from '../images/category4-dessert.jpg'
import Footer from '../footer/Footer';


const Recipe = () => {
  return (
    <>
  
      <div className='main-recipe-div'>
        <div className='main-recipe-div-overlay'>
          <h1 className='main-recipe-div-head'>categories</h1>
        </div>
      </div>
  
      <div className='cat-flex-div'>
        <h1 className='cat-head'>list of categories</h1>
        <div className='cat-underline-div'></div>
      </div>

      <Container className='main-recipe-container'>
        <Row>
          {/* <Col lg={3} className='main-recipe-col1'>
            <div className='main-recipe-col1-div'>
              <div className='main-recipe-img-div'>
                <img alt='' src={image1} className='main-recipe-img' />
              </div>
              <div className='main-recipe-cont-div'>
                <h1 className='main-recipe-cont'>chicken</h1>
              </div>
            </div>
          </Col> */}

          {/* <Col lg={3} className='main-recipe-col1'>
            <div className='main-recipe-col1-div'>
              <div className='main-recipe-img-div'>
                <img alt='' src={image2} className='main-recipe-img' />
              </div>
              <div className='main-recipe-cont-div'>
                <h1 className='main-recipe-cont'>pasta</h1>
              </div>
            </div>
          </Col> */}
{/* 
          <Col lg={3} className='main-recipe-col1'>
            <div className='main-recipe-col1-div'>
              <div className='main-recipe-img-div'>
                <img alt='' src={image3} className='main-recipe-img' />
              </div>
              <div className='main-recipe-cont-div'>
                <h1 className='main-recipe-cont'>vegetarian</h1>
              </div>
            </div>
          </Col> */}

          {/* <Col lg={3} className='main-recipe-col1'>
            <div className='main-recipe-col1-div'>
              <div className='main-recipe-img-div'>
                <img alt='' src={image4} className='main-recipe-img' />
              </div>
              <div className='main-recipe-cont-div'>
                <h1 className='main-recipe-cont'>dessert</h1>
              </div>
            </div>
          </Col> */}

        {/* for trail----------> */}

        <Col lg={3} className='main-recipe-trail' >
        <div className='main-recipe-trail-main-div'>
          <div className='main-recipe-trail-content'>
            <p className='main-recipe-trail-para'></p>
          </div>
          
        </div>
        <button className='main-recipe-trail-button'></button>

        
        
        
        
        </Col>
        <Col lg={3} className='main-recipe-trail' ></Col>
        <Col lg={3} className='main-recipe-trail' ></Col>
        <Col lg={3} className='main-recipe-trail' ></Col>














        </Row>
      </Container>
      <Footer />
    </>
  )
}

export default Recipe