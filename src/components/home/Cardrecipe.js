import React from 'react';
import './cardrecipe.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';


import { IoIosStar } from "react-icons/io";
import { IoIosStarHalf } from "react-icons/io";
import { IoIosStarOutline } from "react-icons/io";
import divimage1 from '../images/taco.jpg'
import divimage2 from '../images/chicken-wings.jpg'
import divimage3 from '../images/burgernew.jpg'
import divimage4 from '../images/fries.jpg'

const Cardrecipe = () => {
    return (
        <>
            <Container fluid className='main-card-container'>
                <div className='carddiv'>
                    <h1 className='main-card-h1'>Latest Recipes</h1>
                    <div className='main-underline'></div>
                </div>


                <Row>
                    <Col lg={3} className='main-card-col'>
                        <div className='main-card-col-maindiv'>
                            <div className='main-card-col-imagediv'>
                                <img alt='' src={divimage1} className='main-card-col-image' />
                            </div>
                            <div className='main-card-col-contentdiv'>
                                <h1 className='main-card-col-h1'>Taco</h1>
                                <div className='icon-div-flex'>
                                    <IoIosStar className='star-icon1' />
                                    <IoIosStar className='star-icon1' />
                                    <IoIosStar className='star-icon1' />
                                    <IoIosStar className='star-icon1' />
                                    <IoIosStar className='star-icon1' />
                                </div>
                                <p className='card-para'>Taco is a traditional Mexican dish consisting of a small hand-sized corn- or wheat-based tortilla topped with a filling.Served with guacamole, salsa or  sour cream and vegetables </p>
                            </div>
                        </div>
                    </Col>


                    <Col lg={3} className='main-card-col'>
                        <div className='main-card-col-maindiv'>
                            <div className='main-card-col-imagediv'>
                                <img alt='' src={divimage3} className='main-card-col-image' />
                            </div>
                            <div className='main-card-col-contentdiv'>
                                <h1 className='main-card-col-h1'>Burger</h1>
                                <div className='icon-div-flex'>
                                    <IoIosStar className='star-icon1' />
                                    <IoIosStar className='star-icon1' />
                                    <IoIosStar className='star-icon1' />
                                    <IoIosStarOutline className='star-icon1' />
                                    <IoIosStarOutline className='star-icon1' />
                                </div>
                                <p className='card-para'>A burger is a patty of ground beef grilled and placed between two halves of a bun. Slices of raw onion, tomato, pickled cucumber, cheese, lettuce, bacon, mayonnaise, and other ingredients add flavor. </p>
                            </div>
                        </div>
                    </Col>


                    <Col lg={3} className='main-card-col'>

                        <div className='main-card-col-maindiv'>
                            <div className='main-card-col-imagediv'>
                                <img alt='' src={divimage2} className='main-card-col-image' />
                            </div>
                            <div className='main-card-col-contentdiv'>
                                <h1 className='main-card-col-h1'>Honey Garlic Chicken</h1>
                                <div className='icon-div-flex'>
                                    <IoIosStar className='star-icon1' />
                                    <IoIosStar className='star-icon1' />
                                    <IoIosStar className='star-icon1' />
                                    <IoIosStar className='star-icon1' />
                                    <IoIosStarHalf className='star-icon1' />
                                </div>
                                <p className='card-para'>Sticky tender boneless chicken thighs in a garlic, soy, and honey sauce. This honey garlic chicken is so simple to make and it’s ready in 20 minutes. Serve with rice.</p>
                            </div>
                        </div>
                        </Col>


                    <Col lg={3} className='main-card-col'>
                        <div className='main-card-col-maindiv'>
                            <div className='main-card-col-imagediv'>
                                <img alt='' src={divimage4} className='main-card-col-image' />
                            </div>
                            <div className='main-card-col-contentdiv'>
                                <h1 className='main-card-col-h1'>Loaded Cheese Fries</h1>
                                <div className='icon-div-flex'>
                                    <IoIosStar className='star-icon1' />
                                    <IoIosStar className='star-icon1' />
                                    <IoIosStar className='star-icon1' />
                                    <IoIosStar className='star-icon1' />
                                    <IoIosStarOutline className='star-icon1' />
                                </div>
                                <p className='card-para'>Loaded fries is a dish consisting of French fries topped with a combination of cheese, sauces, meat, (commonly bacon) and vegetables.Loaded fries are noted for being a cheap but filling dish.</p>
                             </div>
                        </div>
                    </Col>
                </Row>
            </Container>
        </>
    )
}

export default Cardrecipe