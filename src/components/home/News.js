import React from 'react';
import './news.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import newsimage1 from '../images/chickensalad.jpg';
import newsimage2 from '../images/gochujungsauce.jpg';
import newsimage3 from '../images/buttercauliflower.jpg';
import newsimage4 from '../images/cookies.jpg';



const News = () => {
    return (
        <>
            <Container className='main-news-container'>
                <div className='main-news-div'>
                    <h1 className='main-news-head'>Food News</h1>
                    <div className='main-news-underline'></div>
                </div>

                {/* <Row className='main-news-row'>
                    <Col lg={3} xs={10} className='media-col'>
                        <div className='main-news-imagediv'>
                            <img alt='' src={newsimage1} className='main-news-image1' />
                        </div>
                    </Col>
                    <Col lg={9} xs={2} className='media-col'>
                        <div className='main-news-content-div'>
                            <h1 className='main-news-content-h1'>Super Yummy Chicken Salad</h1>
                            <p className='main-news-content-para1'>This Chicken Salad is so good! Protein-packed with a delicious creamy dressing, and perfect for an on-the-go lunch in a sandwich or wrap.</p>
                            <p className='main-news-content-para2'>June 19, 2024</p>
                            <p className='main-news-content-para3'>Read More</p>
                        </div>
                    </Col>
                </Row>
                <hr></hr>


                <Row className='main-news-row'>
                    <Col lg={3} xs={9}>
                        <div className='main-news-imagediv'>
                            <img alt='' src={newsimage2} className='main-news-image1' />
                        </div>
                    </Col>
                    <Col lg={9} xs={3} >
                        <div className='main-news-content-div'>
                            <h1 className='main-news-content-h1'>Incredible Gochujang Sauce</h1>
                            <p className='main-news-content-para1'>This delightful, creamy, silky, incredible gochujang sauce is what I put on everything! Dipped with chicken, drizzled on a bowl, tossed in a salad – perfect in every way.</p>
                            <p className='main-news-content-para2'>April 16, 2024</p>
                            <p className='main-news-content-para3'>Read More</p>
                        </div>
                    </Col>
                </Row>
                <hr></hr> 


                <Row className='main-news-row'>
                    <Col lg={3} xs={9}>
                        <div className='main-news-imagediv'>
                            <img alt='' src={newsimage3} className='main-news-image1' />
                        </div>
                    </Col>
                    <Col lg={9} xs={3}>
                        <div className='main-news-content-div'>
                            <h1 className='main-news-content-h1'>Butter Cauliflower and Chickpeas with Mint Cilantro Sauce</h1>
                            <p className='main-news-content-para1'>This Butter Cauliflower and Chickpeas is a weeknight staple! Roasty spiced cauliflower, a jar of butter sauce, a can of chickpeas, and a pile of steamy rice with a waterfall of mint sauce.</p>
                            <p className='main-news-content-para2'>February 22, 2024</p>
                            <p className='main-news-content-para3'>Read More</p>
                        </div>
                    </Col>
                </Row>
                <hr></hr> 


                 <Row className='main-news-row'>
                    <Col lg={3} xs={9}>
                        <div className='main-news-imagediv'>
                            <img alt='' src={newsimage4} className='main-news-image1' />
                        </div>
                    </Col>
                    <Col lg={9} xs={3}>
                        <div className='main-news-content-div'>
                            <h1 className='main-news-content-h1'>Two Huge Chocolate Chip Cookies</h1>
                            <p className='main-news-content-para1'>Just two chocolate chip cookies – lightly crisp around the edge, and dense and buttery through the middle. They are thick enough to sink your teeth into and just really, really good.</p>
                            <p className='main-news-content-para2'>March 26, 2024</p>
                            <p className='main-news-content-para3'>Read More</p>
                        </div>
                    </Col>
                </Row>
                <hr></hr>  */}




                <Row>
                    <Col lg={3} xs={12} className='media-col'>
                        <div className='main-news-imagediv'>
                            <img alt='' src={newsimage1} className='main-news-image1' />
                        </div>
                    </Col>
                    <Col lg={9} xs={12}  className='media-col-1'>
                        <div className='main-news-content-div'>
                            <h1 className='main-news-content-h1'>Super Yummy Chicken Salad</h1>
                            <p className='main-news-content-para1'>This Chicken Salad is so good! Protein-packed with a delicious creamy dressing, and perfect for an on-the-go lunch in a sandwich or wrap.</p>
                            <p className='main-news-content-para2'>June 19, 2024</p>
                            <p className='main-news-content-para3'>Read More</p>
                        </div>
                    </Col>
                <hr></hr>


                    <Col lg={3} xs={12} className='media-col'>
                        <div className='main-news-imagediv'>
                            <img alt='' src={newsimage2} className='main-news-image1' />
                        </div>
                    </Col>
                    <Col lg={9} xs={12} className='media-col-1' >
                        <div className='main-news-content-div'>
                            <h1 className='main-news-content-h1'>Incredible Gochujang Sauce</h1>
                            <p className='main-news-content-para1'>This delightful, creamy, silky, incredible gochujang sauce is what I put on everything! Dipped with chicken, drizzled on a bowl, tossed in a salad – perfect in every way.</p>
                            <p className='main-news-content-para2'>April 16, 2024</p>
                            <p className='main-news-content-para3'>Read More</p>
                        </div>
                    </Col>
                <hr></hr> 


           
                     <Col lg={3} xs={12}   className='media-col'>
                        <div className='main-news-imagediv'>
                            <img alt='' src={newsimage3} className='main-news-image1' />
                        </div>
                    </Col>
                    <Col lg={9} xs={12}   className='media-col-1'>
                        <div className='main-news-content-div'>
                            <h1 className='main-news-content-h1'>Butter Cauliflower and Chickpeas with Mint Cilantro Sauce</h1>
                            <p className='main-news-content-para1'>This Butter Cauliflower and Chickpeas is a weeknight staple! Roasty spiced cauliflower, a jar of butter sauce, a can of chickpeas, and a pile of steamy rice with a waterfall of mint sauce.</p>
                            <p className='main-news-content-para2'>February 22, 2024</p>
                            <p className='main-news-content-para3'>Read More</p>
                        </div> 
                    </Col>
                <hr></hr> 

 
                    <Col lg={3} xs={12}  className='media-col'>
                        <div className='main-news-imagediv'>
                            <img alt='' src={newsimage4} className='main-news-image1' />
                        </div>
                    </Col>
                    <Col lg={9} xs={12}   className='media-col-1'>
                        <div className='main-news-content-div'>
                            <h1 className='main-news-content-h1'>Two Huge Chocolate Chip Cookies</h1>
                            <p className='main-news-content-para1'>Just two chocolate chip cookies – lightly crisp around the edge, and dense and buttery through the middle. They are thick enough to sink your teeth into and just really, really good.</p>
                            <p className='main-news-content-para2'>March 26, 2024</p>
                            <p className='main-news-content-para3'>Read More</p>
                        </div>
                    </Col>
                <hr></hr>  
                </Row>
            </Container>
        </>
    )
}

export default News;