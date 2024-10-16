import React from 'react';
import './meals.css';
import Footer from '../footer/Footer';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import image1 from '../images/koreanfried-chicken.jpg'
import image2 from '../images/chicken-katsu.jpg'
import image3 from '../images/butter-chicken.jpg'
import image4 from '../images/lomein.jpg'







const Meals = () => {
    return (
        <>
            <div className='main-meals-div'>
                <div className='main-meals-div-overlay'>
                    <h1 className='main-meals-div-head'>meals</h1>
                </div>
            </div>

            <div className='intro-flex-div'>
                <h1 className='intro-head'>chicken</h1>
                <div className='intro-underline-div'></div>
            </div>
            <Container>
                <p className='intro'>"Chicken is a type of domesticated fowl, a subspecies of the red junglefowl. It is one of the most common and widespread domestic animals, with a total population of more than 19 billion as of 2011. Humans commonly keep chickens as a source of food (consuming both their meat and eggs) and, more rarely, as pets."</p>
            </Container>

            <Container className='main-meals-container'>
                <Row>
                    <Col lg={4} className='main-meals-col1'>
                        <div className='main-meals-col1-div'>
                            <div className='main-meals-img-div'>
                                <img alt='' src={image1} className='main-meals-img' />
                            </div>
                            <div className='main-meals-cont-div'>
                                <p className='main-meals-p'>korean</p>
                                <h1 className='main-meals-cont'>korean fried chicken</h1>
                            </div>
                        </div>
                    </Col>


                    <Col lg={4} className='main-meals-col1'>
                        <div className='main-meals-col1-div'>
                            <div className='main-meals-img-div'>
                                <img alt='' src={image2} className='main-meals-img' />
                            </div>
                            <div className='main-meals-cont-div'>
                                <p className='main-meals-p'>japanese</p>
                                <h1 className='main-meals-cont'>chicken katsu</h1>
                            </div>
                        </div>
                    </Col>



                    <Col lg={4} className='main-meals-col1'>
                        <div className='main-meals-col1-div'>
                            <div className='main-meals-img-div'>
                                <img alt='' src={image3} className='main-meals-img' />
                            </div>
                            <div className='main-meals-cont-div'>
                                <p className='main-meals-p'>indian</p>
                                <h1 className='main-meals-cont'>butter chicken</h1>
                            </div>
                        </div>
                    </Col>

                    <Col lg={4} className='main-meals-col1'>
                        <div className='main-meals-col1-div'>
                            <div className='main-meals-img-div'>
                                <img alt='' src={image4} className='main-meals-img' />
                            </div>
                            <div className='main-meals-cont-div'>
                                <p className='main-meals-p'>chinese</p>
                                <h1 className='main-meals-cont'>chicken chowmein</h1>
                            </div>
                        </div>
                    </Col>
                </Row>
            </Container>
            <Footer />
        </>
    )
}

export default Meals