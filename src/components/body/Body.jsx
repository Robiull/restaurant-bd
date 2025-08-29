import React from 'react'
import Menu from './Menu'
import About from './About'
import {Routes,Route} from "react-router-dom";
import Contact from './Contact';
import Home from './Home';
import { CategoryClass } from './CategoryClass';
export const Body = () => {
  return (
    <div>
      <Routes>
        <Route path='/menu' element={<Menu/>}></Route>
        <Route path='/about' element={<About/>}></Route>
        <Route path='/contact' element={<Contact/>}></Route>
        <Route path='/' element={<Home/>}></Route>
        <Route path='/category/:categoryName' element={<CategoryClass/>}></Route>
      </Routes>
        
    </div>
  )
}
