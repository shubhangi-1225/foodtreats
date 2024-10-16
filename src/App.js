import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';


import Navigationbar from './components/navigationbar/Navigationbar';
import Home from './components/home/Home';
import Recipe from './components/recipe/Recipe';
import Ourchefs from './components/ourchefs/Ourchefs';
import Aboutus from './components/aboutus/Aboutus';
import Contactus from './components/contactus/Contactus';
import Details from './components/otherpages/Details';
import Meals from './components/otherpages/Meals';
import Result from './components/otherpages/Result';



function App() {
  return (
    <>
      <Router>
        <Navigationbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/recipe' element={<Recipe />} />
          <Route path='/ourchefs' element={<Ourchefs />} />
          <Route path='/aboutus' element={<Aboutus />} />
          <Route path='/contactus' element={<Contactus />} />
          <Route path='/details' element={<Details />} />
          <Route path='/subrecipe' element={<Meals />} />
          <Route path='/result' element={<Result/>}/>
        </Routes>
      </Router>

    </>
  );
}

export default App;
