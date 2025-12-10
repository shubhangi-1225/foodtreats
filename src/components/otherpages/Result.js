import React from 'react';
import './result.css';

import Footer from '../footer/Footer';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import image1 from '../images/castella-cake.jpg'
import image2 from '../images/sponge-cake.jpg'
import image3 from '../images/banana-cake.jpg'
import image4 from '../images/carrot-cake.jpg'



const Result = () => {
  return (
    <>
       <div className='main-result-div'>
                <div className='main-result-div-overlay'>
                    <h1 className='main-result-div-head'>result</h1>
                </div>
            </div>

            <div className='intro-result-flex-div'>
                <h1 className='intro-result-head'>cake</h1>
                <div className='intro-result-underline-div'></div>
            </div>
            <Container>
                <p className='intro-result'>"Cake is a sweet baked food made from a dough or thick batter usually containing flour and sugar and often shortening, eggs, and a raising agent"</p>
            </Container>

            <Container className='main-result-container'>
                <Row>
                    <Col lg={4} xs={12} className='main-result-col1'>
                        <div className='main-result-col1-div'>
                            <div className='main-result-img-div'>
                                <img alt='' src={image1} className='main-result-img' />
                            </div>
                            <div className='main-result-cont-div'>
                                <p className='main-result-p'>japanese</p>
                                <h1 className='main-result-cont'>castella cake</h1>
                            </div>
                        </div>
                    </Col>


                    <Col lg={4} xs={12} className='main-result-col1'>
                        <div className='main-result-col1-div'>
                            <div className='main-result-img-div'>
                                <img alt='' src={image2} className='main-result-img' />
                            </div>
                            <div className='main-result-cont-div'>
                                <p className='main-result-p'>europe</p>
                                <h1 className='main-result-cont'>fruit cake</h1>
                            </div>
                        </div>
                    </Col>



                    <Col lg={4} xs={12} className='main-result-col1'>
                        <div className='main-result-col1-div'>
                            <div className='main-result-img-div'>
                                <img alt='' src={image3} className='main-result-img' />
                            </div>
                            <div className='main-result-cont-div'>
                                <p className='main-result-p'>philippines</p>
                                <h1 className='main-result-cont'>banana cake</h1>
                            </div>
                        </div>
                    </Col>

                    <Col lg={4} xs={12} className='main-result-col1'>
                        <div className='main-result-col1-div'>
                            <div className='main-result-img-div'>
                                <img alt='' src={image4} className='main-result-img' />
                            </div>
                            <div className='main-result-cont-div'>
                                <p className='main-result-p'>europe</p>
                                <h1 className='main-result-cont'>carrot cake</h1>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
            <Footer />
 
    </>
  )
}

export default Result