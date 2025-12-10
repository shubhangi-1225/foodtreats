import React from 'react';
import './navigationbar.css';

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

import { NavLink } from 'react-router-dom';
import { FaSearch } from "react-icons/fa";


const Navigationbar = () => {
     
   function searchRecipe(){
    console.log("hiiiii");
    

   }

  //  const searchRecipe = () =>{
  //     console.log("hey");
     
  //   }

  
 
   
  
  return (
    <>
      <Navbar expand="lg" className="main-navbar" fixed='top'>
        <Container >
          <Navbar.Brand href="#home" className='main-navbar-brand'>FOOD TREATS</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" className='nav-bar-toggle' />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <NavLink to='/' className="nav-link           main-navbar-navlink">Home</NavLink>
              <NavLink to='/recipe' className="nav-link     main-navbar-navlink">Categories</NavLink>
              <NavLink to='/ourchefs' className="nav-link   main-navbar-navlink">Our Chefs</NavLink>
              <NavLink to='/aboutus' className="nav-link    main-navbar-navlink">About Us</NavLink>
              <NavLink to='/contactus' className="nav-link  main-navbar-navlink">Contact Us</NavLink>
              {/* <NavLink to='/category' className="nav-link  main-navbar-navlink">Meals</NavLink */}
              {/* <NavLink to='/details' className="nav-link    main-navbar-navlink">Details</NavLink> */}
              <NavLink to='/result' className="nav-link    main-navbar-navlink">Result</NavLink>

              {/* below is for search input and button ------------------------------ */}
              <input placeholder='Search recipes...' className='main-form'></input>
              <button className='main-icon' onClick={searchRecipe}><FaSearch /></button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  )
}

export default Navigationbar



// Detail Rough Code 

// useState hoga 
// UseEffect hoga
// Api call hoga
// uske baad setData response.data.meals[0]
// uske baad data.name data.instruction 