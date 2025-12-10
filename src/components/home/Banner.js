import React from 'react';
import './banner.css';
import { useNavigate } from 'react-router-dom';


const Banner = () => {

    const navigate = useNavigate();

    const buttonOne = () => {
        navigate('/recipe');      // Navigates to the /recipe page
        //  navigate('/ourchefs');    // on a click you cant render 2 pages
    }
    const buttonTwo = () => {
        navigate('/ourchefs')
    }


    return (
        <>
            <div className='main-banner-div'>
                <div className='main-banner-overlay'>
                    <h1 className='main-banner-h1'>WELCOME TO <span className='main-banner-span1'>FOOD TREATS</span></h1>
                    <p className='main-banner-p'>" No matter how you cook, <span className='main-banner-span2'>Food Treats</span> has many the recipes."</p>
                    <div className='main-banner-btn-flex'>
                        <button onClick={buttonOne} className='main-banner-btn1'>Categories</button>
                        <button onClick={buttonTwo} className='main-banner-btn2'>Ourchefs</button>
                    </div>

                </div>


            </div>











        </>
    )
}

export default Banner