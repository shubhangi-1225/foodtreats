import React,{useEffect,useState} from 'react';
import { useParams,useNavigate} from 'react-router-dom';
import axios from 'axios';
import './meals.css';
// import Footer from '../footer/Footer';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

const Meals = () => {
    const {id} = useParams(); 
    const [meals,setMeals] = useState([])

    const navigate = useNavigate();

    const clickHandle =()=>{
        navigate('/details')
    }

    useEffect(()=>{
        axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${id}`)
        .then((response)=>{
            setMeals(response.data.meals)
            console.log(response.data.meals)
        })
        .catch(()=>{
            console.error("failed");
            
        })
    },[id])



    const [categoryDesc, setCategoryDesc] = useState('')

    useEffect(() => {
      axios.get('https://www.themealdb.com/api/json/v1/1/categories.php')
        .then((response) => {
          // console.log(response, 'data fetched');
          console.log(response.data.categories);
        const data = response.data.categories;
       const desc =  data.filter((item) => item.strCategory.toLowerCase() === id.toLowerCase());
        setCategoryDesc(desc[0]); 
        console.log(desc)
       
        //   setmealcategoryData(response.data.categories)
        })
        .catch((error) => {
          console.log(error);
  
        })
    }, [])

  return (
    <>
             <div className='main-meals-div'>
               <div className='main-meals-div-overlay'>
                     <h1 className='main-meals-div-head'>meals</h1>
                 </div>
             </div>

             <div className='intro-flex-div'>
                 <h1 className='intro-head'>{id}</h1>
                <div className='intro-underline-div'></div>
            </div>

            <Container>
                <p className='intro'>{categoryDesc.strCategoryDescription}</p>
            </Container>
             <Container className='main-meals-container'>
                <Row>
                    {meals.map((meal)=>{
                        return( 
                               <Col lg={4} xs={12} className='main-meals-col1' key={meal.idMeal}>
                                                    <div className='main-meals-col1-div'>
                                                       <div className='main-meals-img-div'>
                                                            <img alt=''
                                                             src={meal.strMealThumb} className='main-meals-img' onClick={clickHandle}/>
                                                      </div>
                                                  <div className='main-meals-cont-div'>
                                                              <p className='main-meals-p'>korean</p>
                                                           <h1 className='main-meals-cont'>{meal.strMeal}</h1>
                                                          </div>
                                                      </div>
                                               </Col>
                    )
                    })}
                </Row>
             </Container>

</>
  )
}

export default Meals



// ORIGINAL BY NIDI

// import React, { useEffect, useState } from 'react';

// import './meals.css';
// import Footer from '../footer/Footer';
// import Container from 'react-bootstrap/Container';
// import Row from 'react-bootstrap/Row';
// import Col from 'react-bootstrap/Col';

// import image1 from '../images/koreanfried-chicken.jpg'
// import image2 from '../images/chicken-katsu.jpg'
// import image3 from '../images/butter-chicken.jpg'
// import image4 from '../images/lomein.jpg'
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { useParams } from 'react-router-dom';




// const Meals = ({ category }) => {
//     const [meals, setMeals] = useState([]); 
//     const [error, setError] = useState(null);
//     // To store meals of the selected category
// //   const [selectedCategory, setSelectedCategory] = useState(""); 
//     // Filter by Category
// // const [filterCategory, setfilterCategory] = useState([])
// // const {id} = useParams();
//     // console.log(filterCategory,'dgdygdydgy');
    


//         //  BY NIDI
//     // useEffect(()=>{
//     //     axios.get('https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}')
//     //     .then((response)=>{
//     //         // console.log(response,'data fetched');
//     //         console.log(response.data.meals);
//     //         setfilterCategory(response.data.meals)

//     //     })
//     // },[])

// // BY CHATGPT    
// useEffect(() => {
//     if (!category) return; // Do nothing if no category is provided

//     // Fetch data dynamically based on the category
//     axios
//       .get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
//       .then((response) => {
//         console.log((response.data.meals))
//         setMeals(response.data.meals); // Set the meals data
//       })
//       .catch((err) => {
//         setError(err.message); // Handle error
//       });
//   }, [category]);







    // const navigate = useNavigate();

    // const clickHandle =()=>{
    //     navigate('/details')
    // }

//     return (
//         <>
//             <div className='main-meals-div'>
//                 <div className='main-meals-div-overlay'>
//                     <h1 className='main-meals-div-head'>meals</h1>
//                 </div>
//             </div>

//             <div className='intro-flex-div'>
//                 <h1 className='intro-head'>{category}</h1>
//                 <div className='intro-underline-div'></div>
//             </div>
//             <Container>
//                 <p className='intro'>"Chicken is a type of domesticated fowl, a subspecies of the red junglefowl. It is one of the most common and widespread domestic animals, with a total population of more than 19 billion as of 2011. Humans commonly keep chickens as a source of food (consuming both their meat and eggs) and, more rarely, as pets."</p>
//             </Container>

//             <Container className='main-meals-container'>
//                 <Row>

// {/* By CHATGPT */}
//                 {meals.map((meal) => (
//                       <Col lg={4} xs={12} className='main-meals-col1' key={meal.idMeal}>
//                       <div className='main-meals-col1-div'>
//                           <div className='main-meals-img-div'>
//                               <img alt='' src={meal.strMealThumb} className='main-meals-img' onClick={clickHandle} />
//                           </div>
//                           <div className='main-meals-cont-div'>
//                               <p className='main-meals-p'>korean</p>
//                               <h1 className='main-meals-cont'>{meal.strMeal}</h1>
//                           </div>
//                       </div>
//                   </Col>
//                 ))}
// {/* By Nidi */}
//                   {/* {
//                     filterCategory.map((element)=>(
//                         <Col lg={4} xs={12} className='main-meals-col1' key={element.idMeal}>
//                         <div className='main-meals-col1-div'>
//                             <div className='main-meals-img-div'>
//                                 <img alt='' src={element.strMealThumb} className='main-meals-img' onClick={clickHandle} />
//                             </div>
//                             <div className='main-meals-cont-div'>
//                                 <p className='main-meals-p'>korean</p>
//                                 <h1 className='main-meals-cont'>{element.strMeal}</h1>
//                             </div>
//                         </div>
//                     </Col>

//                     ))
                 
//                   } */}


//                     {/* <Col lg={4} xs={12} className='main-meals-col1'>
//                         <div className='main-meals-col1-div'>
//                             <div className='main-meals-img-div'>
//                                 <img alt='' src={image2} className='main-meals-img' />
//                             </div>
//                             <div className='main-meals-cont-div'>
//                                 <p className='main-meals-p'>japanese</p>
//                                 <h1 className='main-meals-cont'>chicken katsu</h1>
//                             </div>
//                         </div>
//                     </Col> */}




//                     {/* <Col lg={4} xs={12} className='main-meals-col1'>
//                         <div className='main-meals-col1-div'>
//                             <div className='main-meals-img-div'>
//                                 <img alt='' src={image3} className='main-meals-img' />
//                             </div>
//                             <div className='main-meals-cont-div'>
//                                 <p className='main-meals-p'>indian</p>
//                                 <h1 className='main-meals-cont'>butter chicken</h1>
//                             </div>
//                         </div>
//                     </Col> */}

//                     {/* <Col lg={4} xs={12} className='main-meals-col1'>
//                         <div className='main-meals-col1-div'>
//                             <div className='main-meals-img-div'>
//                                 <img alt='' src={image4} className='main-meals-img' />
//                             </div>
//                             <div className='main-meals-cont-div'>
//                                 <p className='main-meals-p'>chinese</p>
//                                 <h1 className='main-meals-cont'>chicken chowmein</h1>
//                             </div>
//                         </div>
//                     </Col> */}
//                 </Row>
//             </Container>
//             <Footer />
//         </>
//     )
// }

// export default Meals