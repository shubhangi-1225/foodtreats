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

          {/* { BELOW   List all meal categories} */}
          <Route path='/recipe' element={<Recipe />} />

          {/* { BELOW   Filter by Category} */}
          <Route path='/category/:id' element={<Meals />} /> 
    
          <Route path='/ourchefs' element={<Ourchefs />} />
          <Route path='/aboutus' element={<Aboutus />} />
          <Route path='/contactus' element={<Contactus />} />

          {/* BELOW  Lookup full meal details by id  */}
          <Route path='/details' element={<Details />} />

          {/* BELOW Search meal by name */}
          <Route path='/result' element={<Result/>}/>
        </Routes>
      </Router>

    </>
  );
}

export default App;
