import React from 'react';
import './navigationbar.css';

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

import { NavLink } from 'react-router-dom';
import { FaSearch } from "react-icons/fa";


const Navigationbar = () => {
  return (
    <>
      <Navbar expand="lg" className="main-navbar" fixed='top'>
        <Container fluid>
          <Navbar.Brand href="#home" className='main-navbar-brand'>FOOD TREATS</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <NavLink to='/' className="nav-link           main-navbar-navlink">Home</NavLink>
              <NavLink to='/recipe' className="nav-link     main-navbar-navlink">Categories</NavLink>
              <NavLink to='/subrecipe' className="nav-link  main-navbar-navlink">Meals</NavLink>
              <NavLink to='/details' className="nav-link    main-navbar-navlink">Details</NavLink>
              <NavLink to='/result' className="nav-link    main-navbar-navlink">Result</NavLink>
              <NavLink to='/ourchefs' className="nav-link   main-navbar-navlink">Our Chefs</NavLink>
              <NavLink to='/aboutus' className="nav-link    main-navbar-navlink">About Us</NavLink>
              <NavLink to='/contactus' className="nav-link  main-navbar-navlink">Contact Us</NavLink>

              {/* below is for search input and button ------------------------------ */}
              <input placeholder='Search recipes...' className='main-form'></input>
              <button className='main-icon'><FaSearch /></button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  )
}

export default Navigationbar