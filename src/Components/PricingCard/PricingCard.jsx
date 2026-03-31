import React from 'react'
import Features from './Features'

const PricingCard = ({ pricing }) => {
    const { name, price, duration, features } = pricing
    return (
        <div className='flex flex-col border bg-amber-400 rounded-2xl p-4 mt-5 text-black'>
            <div >
                <h1 className='text-5xl font-bold '>{name}</h1>
                <h3 className='text-3xl font-semibold'>Pirce : {price}</h3>
                <p className='text-3xl font-semibold'>Duration : {duration}</p>
            </div>
            <div className='border rounded-2xl bg-amber-800 p-5 mt-5 flex-1'>
                {features.map((features, index) => <Features key={index} features={features}></Features>)}
            </div>
            <button className='btn mt-3'>Subcribe</button>
        </div>
    )
}

export default PricingCard
