import React from 'react'
import style from "./FoodInput.module.css"
const FoodInput = ({handleKeyDown}) => {

  return (
   <input type='text' placeholder='Enter the food Item here ' className={style.foodinput} 
  onKeyDown={handleKeyDown}
   ></input>
  )
}

export default FoodInput 
