import React, { useEffect, useState } from 'react';
import './recipe.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import image1 from '../images/category-chicken.jpg'
import image2 from '../images/category-pastanew.jpg'
import image3 from '../images/category-vegetarian.jpg'
import image4 from '../images/category4-dessert.jpg'
import Footer from '../footer/Footer';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios'


const Recipe = () => {

  // List all meal categories  ---->

  const [mealcategoryData, setmealcategoryData] = useState([])




  useEffect(() => {
    axios.get('https://www.themealdb.com/api/json/v1/1/categories.php')
      .then((response) => {
        // console.log(response, 'data fetched');
        console.log(response.data.categories);
        setmealcategoryData(response.data.categories)
      })
      .catch((error) => {
        console.log(error);

      })
  }, [])

  // const navigate = useNavigate();

  // const clickonImg =()=>{
  //   navigate('/subrecipe')
  // }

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

          {
            mealcategoryData.map((element) => (

              <Col lg={3} xs={6} className='main-recipe-col1' key={element.idCategory}>
                <Link to={`/category/${element.strCategory}`}>

                  <div className='main-recipe-col1-div'>
                    <div className='main-recipe-img-div'>
                      <img alt='' src={element.strCategoryThumb} className='main-recipe-img' />
                    </div>
                    <div className='main-recipe-cont-div'>
                      <h1 className='main-recipe-cont'>{element.strCategory}</h1>
                    </div>
                  </div>
                </Link>

              </Col>

            ))
          }

          {/* <Col lg={3} xs={6}  className='main-recipe-col1'>
            <div className='main-recipe-col1-div'>
              <div className='main-recipe-img-div'>
                <img alt='' src={image2} className='main-recipe-img' />
              </div>
              <div className='main-recipe-cont-div'>
                <h1 className='main-recipe-cont'>pasta</h1>
              </div>
            </div>
          </Col>  */}

          {/* <Col lg={3} xs={6}   className='main-recipe-col1'>
            <div className='main-recipe-col1-div'>
              <div className='main-recipe-img-div'>
                <img alt='' src={image3} className='main-recipe-img' />
              </div>
              <div className='main-recipe-cont-div'>
                <h1 className='main-recipe-cont'>vegetarian</h1>
              </div>
            </div>
          </Col>  */}

          {/* <Col lg={3}  xs={6}  className='main-recipe-col1'>
            <div className='main-recipe-col1-div'>
              <div className='main-recipe-img-div'>
                <img alt='' src={image4} className='main-recipe-img' />
              </div>
              <div className='main-recipe-cont-div'>
                <h1 className='main-recipe-cont'>dessert</h1>
              </div>
            </div>
          </Col>  */}












        </Row>
      </Container >
      <Footer />
    </>
  )
}

export default Recipe