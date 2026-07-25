import React from 'react'
import './DescriptionBox.css'

const DescriptionBox = ()=>{
    return(
        <div className="descriptionbox">
            <div className="descriptionbox-navigator">
                <div className="descriptionbox-nav-box">Description</div>
                <div className="descriptionbox-nav-box fade">Reviews (122)</div>
            </div>
            <div className="descriptionbox-description">
                <p>An e-commerce website is an online platform that facilitates buying and selling of products or services over the internet. It serves as a virtual marketplace where businesses and individuals showcase their products, interact with customers, and conduct transactions without the need for a physical presence. E-commerce websites have gained immense popularity due to their convenient acessibility, and the global reach they offer</p>
                <p>
E-commerce websites typically feature a user-friendly interface that allows customers to browse through product categories, view detailed product descriptions, images, and prices, and add items to a virtual shopping cart. They often include search functionalities, filters, and sorting options to help users find products quickly. Additionally, e-commerce websites may offer customer reviews and ratings to assist buyers in making informed decisions.</p>
                
            </div>
        </div>
    )
}
export default DescriptionBox;