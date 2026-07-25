import React from 'react'
import Hero from '../component/Hero/Hero'
import Popular from '../component/Popular/Popular'
import Offer from '../component/Offers/Offer'
import NewCollections from '../component/NewCollections/NewCollections'
import Newsletter from '../component/Newsletter/Newsletter'


const Shop = () => {

    return (
        <div>
            <Hero/>
            <Popular/>
            <Offer/>
            <NewCollections/>
            <Newsletter/>
            
        </div>
    )
}   
export default Shop