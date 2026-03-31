import { CircleCheckBig } from 'lucide-react'
import React from 'react'

const Features = ({features}) => {
    console.log(features)
    return (
        <div className='my-4'>
            <p className='flex'><CircleCheckBig className='mr-4'></CircleCheckBig> {features}</p>
        </div>
    )
}

export default Features
