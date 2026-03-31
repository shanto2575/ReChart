import React, { use } from 'react'
import PricingCard from '../PricingCard/PricingCard'
import DaisyPricingCard from '../DaisyPricingCard/DaisyPricingCard';

const PricingOption = ({ PricingPromise }) => {
    const pricingData = use(PricingPromise)
    const plans=pricingData.plans;
    

    return (
        <div>
            <h2 className='text-5xl text-center mt-10'>Get Our MemberShips</h2>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-7'>
                {/* {
                    plans.map(pricing => <PricingCard key={pricing.id} pricing={pricing}></PricingCard>)
                } */}
                {
                    plans.map(pricing=> <DaisyPricingCard key={pricing.id} pricing={pricing}></DaisyPricingCard>)
                }
            </div>
        </div>
    )
}

export default PricingOption