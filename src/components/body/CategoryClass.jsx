import { useParams } from 'react-router-dom';
import React from 'react'
import Category from './Category';

export const CategoryClass = () => {
    const {categoryName}=useParams()
    console.log("category Name :",categoryName)
    return (
        <Category categoryName={categoryName}/>
    )
}
