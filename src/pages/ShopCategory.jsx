import React, { useContext } from 'react';
import './CSS/ShopCategory.css';
import dropdown_icon from '../component/Assets/dropdown_icon.png';
import { ShopContext } from '../content/ShopContext';
import Item from '../component/Item/Item';

const ShopCategory = (props) => {
  const { all_product } = useContext(ShopContext);

  // 1. Filter the products once outside of the return statement
  const filteredProducts = all_product.filter(
    (item) => item.category === props.category
  );
  
  // 2. Get the total count of products in this category
  const totalProducts = filteredProducts.length;

  return (
    <div className='shop-category'>
      <img className='shopcategory-banner' src={props.banner} alt="" />
      <div className="shopcategory-indexSort">
        <p>
          {/* FIX: Use the calculated totalProducts for dynamic display */}
          <span>Showing 1-{Math.min(12, totalProducts)}</span> out of {totalProducts} products
        </p>
        <div className="shopcategory-sort">
          Sort by
          <img src={dropdown_icon} alt="" />
        </div>
      </div>
      <div className="shopcategory-products">
        {/* 3. Use the pre-filtered array for mapping */}
        {filteredProducts.map((item, i) => (
          <Item 
            key={item.id} // Use item.id as key for better React performance
            id={item.id} 
            name={item.name} 
            image={item.image} 
            new_price={item.new_price} 
            old_price={item.old_price} 
          />
        ))}
      </div>
      <div className="shopcategory-loadmore">
        Explore more
      </div>
    </div>
  )
}

export default ShopCategory;