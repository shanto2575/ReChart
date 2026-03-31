import React from 'react'
import Features from './../PricingCard/Features';

const DaisyPricingCard = ({ pricing }) => {
    const {name,price,popular,features}=pricing
    return (
        <div>
            <div className="card w-96 bg-base-100 shadow-sm ">
                <div className="card-body border rounded-2xl mt-7 ">
                    {popular && <span className="badge badge-xs badge-warning">Most Popular</span>}
                    <div className="flex justify-between items-center">
                        <h2 className="text-3xl font-bold">{name}</h2>
                        <span className="text-xl text-green-500">${price}/month</span>
                    </div>
                    <ul className="mt-6 flex flex-col gap-2 text-xs">
                        {
                            features.map((features,index)=><li key={index}>
                            <svg xmlns="http://www.w3.org/2000/svg" className="size-4 me-2 inline-block text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                            <span>{features}</span>
                        </li>)
                        }
                    </ul>
                    <div className="mt-6">
                        <button className="btn btn-primary btn-block">Subscribe</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DaisyPricingCard