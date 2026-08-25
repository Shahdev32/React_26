import style from "./Item.module.css";

const Item = ({ foodItem }) => {
   
    const handleBuyButtonClicked =(event)=>{
      console.log(event)
      console.log(`${foodItem} item being bought`)

    }
  return (
    <li className={`${style["list-group-item"]} ${style["kg-item"]}`}>
      <span className={style["kg-span"]}>{foodItem}</span>
      <button className={style.button}
     onClick={(event)=>handleBuyButtonClicked(event)}
      >
        
        Buy</button>
    </li>
  );
};

export default Item;