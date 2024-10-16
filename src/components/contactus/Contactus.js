import React from 'react';
import './contactus.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Footer from '../footer/Footer';

const Contactus = () => {
  return (
    <>
      <div className='main-contact-background'>
        <div className='main-contact-overlay'>
          <h1 className='main-contact-head1'>Contact Us</h1>
        </div>
      </div>
      <Container className='main-contact-container'>
        <Row>
          <Col lg={7} className='main-contact-col1'>
            <div className='main-contact-div1'>
              {/* <div className='main-contact-box'> */}
              <div className='underline-flex-div'>
                <h1 className='main-contact-box-h1'>Send Us a Message</h1>
                <div className='underline-new'></div>
              </div>
              <form>
                <div >
                  <input className='main-contact-input1'
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Name"

                  />
                </div>

                <div >
                  <input className='main-contact-input1'
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Email"

                  />
                </div>

                <div >
                  <input className='main-contact-input1'
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Subject"

                  />
                </div>

                <div>
                  <textarea className='main-contact-text'
                    id="message"
                    name="message"
                    placeholder="Message"
                  />
                </div>
                <button className='main-contact-button'>Submit</button>
              </form>
            </div>
            {/* </div> */}
          </Col>

          <Col lg={5} className='main-contact-col2'>
            <div className='main-contact-contentdiv'>
              <div className='underline-flex-div-new'>
                <h1 className='main-contact-contentdiv-h1'>Registered Office</h1>
                <div className='underline-new1'></div>
              </div>

              <div>
                <p className='main-contact-contentdiv-para'>Address</p>
                <p className='main-contact-contentdiv-p'>Recipe north street, opp secure garden. Hotel View, City State Office, Melbournebr Australia. 123456</p>
              </div>

              <div>
                <p className='main-contact-contentdiv-para'>Phone</p>
                <p className='main-contact-contentdiv-p'>+123 4567 890</p>
              </div>


              <div>
                <p className='main-contact-contentdiv-para'> Fax</p>
                <p className='main-contact-contentdiv-p'>+123 4567 890</p>
              </div>

              <div>
                <p className='main-contact-contentdiv-para'>Email</p>
                <p className='main-contact-contentdiv-p'> info@foodtreats.com</p>
              </div>

            </div>

          </Col>

          <Col lg={12}>

            <div className='main-contact-map'>
              <div className='underline-flex-div-new-map'>
                <h1 className='main-contact-map-h1'>Find Location on Map</h1>
                <div className='underline-new-map'></div>
              </div>
              <p>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2484.256174643128!2d-0.13988892439412906!3d51.49016631196341!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604b56fffff95%3A0x48e495bcf01fe969!2sMelbourne%20House%20Hotel!5e0!3m2!1sen!2sin!4v1726767149648!5m2!1sen!2sin"
                  className='main-contact-iframe'
                  allowfullscreen=""
                  loading="lazy"
                  title='iframe'
                  referrerpolicy="no-referrer-when-downgrade">
                </iframe>
              </p>
            </div>
          </Col>

        </Row>
      </Container>
      <Footer />
    </>
  )
}

export default Contactus