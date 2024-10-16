import React from 'react'
import './details.css'
import Footer from '../footer/Footer'

import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'

import foodimage from '../images/burgerimage.jpg';
import { TfiCheckBox } from "react-icons/tfi";



const Details = () => {
  return (
    <>
      <div className='main-detail-div'>
        <div className='main-detail-div-overlay'>
          <h1 className='main-detail-div-head'>recipe details</h1>
        </div>
      </div>


      <Container className='main-detail-container'>
        <Row className='main-detail-row1'>
          <Col lg={6} className='main-detail-row1-col1'>
            <div className='main-detail-col1-image-div'>
              <img alt='' src={foodimage} className='image-style' />
            </div>
          </Col>


          <Col lg={6} className='main-detail-row1-col1'>
            <div className='main-detail-col1-content-div'>
              <div className='main-detail-flex-div-one'>
                <h1 className='main-detail-flex-div-one-h1'>smash burger</h1>
                <div className='underline-detail-h1'></div>
              </div>

              <div>
                <h1 className='main-detail-category-h1'>category  </h1>
                <p className='main-detail-category-p'>non-vegetarian</p>
              </div>

              <div>
                <h1 className='main-detail-category-h1'>area  </h1>
                <p className='main-detail-category-p'>germany</p>
              </div>

              <div>
                <h1 className='main-detail-category-h1'>tags  </h1>
                <div className='tag-flex'>
                  <p className='main-detail-category-p'>juicy pork | </p>
                  <p className='main-detail-category-p'> thai sauce | </p>
                  <p className='main-detail-category-p'> cheesy pork  </p>
                </div>
              </div>

              <div>

                {/* <a href="https://youtu.be/2Vw0F_utGcY?si=NvHW2pnu6DJTH_Z-" target="_blank" rel="noopener noreferrer" className='main-detail-a'>https://youtu.be/2Vw0F_utGcY?si=NvHW2pnu6DJTH_Z-</a>  */}

                <a href="https://youtu.be/2Vw0F_utGcY?si=NvHW2pnu6DJTH_Z-" target="_blank" rel="noopener noreferrer" className='main-detail-a'><button className='anchor-btn'>watch video</button></a>
              </div>

            </div>
          </Col>
        </Row>

        <Row className='main-detail-row2'>
          <div className='main-detail-row2-flex'>
            <h1 className='main-detail-row2-h1'>ingredients</h1>
            <div className='main-detail-row2-div'></div>
          </div>

          <Col lg={3} className='main-detail-col3'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1'>1</h1>
              <p className='col3-p'>pork minced</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1'>2</h1>
              <p className='col3-p'>lime</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1'>3</h1>
              <p className='col3-p'>ginger</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1'>4</h1>
              <p className='col3-p'>red cabbage</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>5</h1>
              <p className='col3-p-1'>white cabbage</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>6</h1>
              <p className='col3-p-1'>carrots</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>7</h1>
              <p className='col3-p-1'>spring onion</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>8</h1>
              <p className='col3-p-1'>red chilli</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>9</h1>
              <p className='col3-p-1'>coriander</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>10</h1>
              <p className='col3-p-1'>peanuts (optional)</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>11</h1>
              <p className='col3-p-1'>thai red curry paste</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>12</h1>
              <p className='col3-p-1'>soy sauce</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>13</h1>
              <p className='col3-p-1'>peanut butter</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>14</h1>
              <p className='col3-p-1'>coconut milk</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>15</h1>
              <p className='col3-p-1'>vegetable oil</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>16</h1>
              <p className='col3-p-1'>buns</p>
            </div>
          </Col>

        </Row>

        <Row className='main-detail-row3'>

          <div className='main-detail-row2-flex-new'>
            <h1 className='main-detail-row2-h1-new'>measurements</h1>
            <div className='main-detail-row2-div-new'></div>
          </div>


          <Col lg={3} className='main-detail-col3'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1'>1</h1>
              <p className='col3-p'>500g, 5% fat</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1'>2</h1>
              <p className='col3-p'>2, juiced</p>
            </div>
          </Col>


          <Col lg={3} className='main-detail-col3'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1'>3</h1>
              <p className='col3-p'>6cm, grated</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1'>4</h1>
              <p className='col3-p'>1/2 cup shredded</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>5</h1>
              <p className='col3-p-1'>1/2 cup shredded</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>6</h1>
              <p className='col3-p-1'>2 medium, grated</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>7</h1>
              <p className='col3-p-1'>3, thinly sliced</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>8</h1>
              <p className='col3-p-1'>1, thinly sliced</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>9</h1>
              <p className='col3-p-1'>15g, roughly chopped</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>10</h1>
              <p className='col3-p-1'>20g, roasted</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>11</h1>
              <p className='col3-p-1'>2 tsp</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>12</h1>
              <p className='col3-p-1'>2 tbsp, less salted</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>13</h1>
              <p className='col3-p-1'>2 tbsp, smooth</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>14</h1>
              <p className='col3-p-1'>100ml, light</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>15</h1>
              <p className='col3-p-1'>1 tbsp</p>
            </div>
          </Col>

          <Col lg={3} className='main-detail-col3-1'>
            <div className='main-detail-col3-flexdiv' >
              <h1 className='col3-h1-1'>16</h1>
              <p className='col3-p-1'>4 whole</p>
            </div>
          </Col>

        </Row>
        <Row className='main-detail-row4'>
          <div className='main-detail-row2-flex-new-inst'>
            <h1 className='main-detail-row2-h1-new-inst'>instructions</h1>
            <div className='main-detail-row2-div-new-inst'></div>
          </div>


          <ul>
            <li>
              <TfiCheckBox className='inst-icon' />
              <span className='inst-span-new'>Tip the mince, the lime zest and half the ginger into a large bowl. </span>
            </li>

            <li>
              <TfiCheckBox className='inst-icon' />
              <span className='inst-span'> Beat for 3-5 mins with a wooden spoon until the meat is pale and uniform in texture.  </span>
            </li>

            <li>
              <TfiCheckBox className='inst-icon' />
              <span className='inst-span'>Shape into four even-sized patties, about 3mm thick, then place on a plate and chill in the fridge. </span>
            </li>


            <li>
              <TfiCheckBox className='inst-icon' />
              <span className='inst-span'> Next, make the slaw.  </span>
            </li>

            <li>
              <TfiCheckBox className='inst-icon' />
              <span className='inst-span'>  Mix both cabbages, the carrot, spring onion, chilli, coriander, peanuts, if you like, juice 1½ limes, the remaining ginger and 1 tbsp soy sauce together until well combined, Set aside. </span>
            </li>

            <li>
              <TfiCheckBox className='inst-icon' />
              <span className='inst-span'> Set a small pan over a medium heat. </span>
            </li>

            <li>
              <TfiCheckBox className='inst-icon' />
              <span className='inst-span'>  Add the curry paste and cook for 2 mins until fragrant.  </span>
            </li>


            <li>
              <TfiCheckBox className='inst-icon' />
              <span className='inst-span'> Mix in 1 tbsp soy sauce, the peanut butter and coconut milk.  </span>
            </li>


            <li>
              <TfiCheckBox className='inst-icon' />
              <span className='inst-span'>Simmer for 2 mins, stirring frequently, until slightly thickened. </span>
            </li>

            <li>
              <TfiCheckBox className='inst-icon' />
              <span className='inst-span'>Remove from the heat and add the remaining lime juice. Set aside. </span>
            </li>

            <li>
              <TfiCheckBox className='inst-icon' />
              <span className='inst-span'>Heat the oil in a large frying pan over a high heat.  </span>
            </li>


            <li>
              <TfiCheckBox className='inst-icon' />
              <span className='inst-span'> Fry the burgers for 3-4 mins on each side, pushing down with a spatula to create crispy edges.</span>
            </li>

            <li>
              <TfiCheckBox className='inst-icon' />
              <span className='inst-span'> Lightly toast the cut side of the brioche rolls in the burger pan, then fill with the satay sauce, 1 patty each, the slaw and a final drizzle of satay sauce,Serve with extra slaw on the side.</span>
            </li>
          </ul>


          {/* <div className='main-detailrow4-flex-div'>
          <TfiCheckBox className=''/>
          <p>Tip the mince, the lime zest and half the ginger into a large bowl. Beat for 3-5 mins with a wooden spoon until the meat is pale and uniform in texture. Shape into four even-sized patties, about 3mm thick, then place on a plate and chill in the fridge.</p>
          </div> */}

        </Row>
      </Container>
      <Footer />
    </>
  )
}

export default Details
