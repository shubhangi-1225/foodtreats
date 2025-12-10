import React from 'react';
import './message.css';



const Message = () => {
    return (
        <>
        
            <div className='main-message-div'>
                <h1 className='main-message-head'>Message from Founder</h1>
                <div className='main-message-underline'></div>
            </div>

            <div className='main-message-div-image'>
                <div className='main-message-div-overlay'>
                    <div className='main-message-border'>
                        <h1 className='main-message-h1'>First, we eat. Then, we do everything else.</h1>
                        <p className='main-message-p'>Welcome to <span className='main-message-span'>Food Treats</span>, where food is not just sustenance—it's a way of bringing people together, celebrating cultures, and creating memories. My passion for food started at a young age, inspired by family gatherings where every meal told a story, and every dish carried the essence of tradition and love. Thank you for joining us on this flavorful journey.</p>
                        <p className='last'>Bon appétit !</p>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Message