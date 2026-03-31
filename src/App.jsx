import React, { Suspense } from 'react';
import './App.css'
import DaisyNav from './Components/DaisyNav/DaisyNav';
import Navbar from './Components/NavBar/Navbar';
import PricingOption from './Components/PricingOption/PricingOption';
import ResultChart from './Components/ResultChart/ResultChart';
import axios from 'axios'
import MarkChart from './Components/MarkChart/MarkChart';
import { CircleLoader, RiseLoader } from 'react-spinners';



const PricingPromise = fetch('pricingOption.json')
    .then(res => res.json())


const MarkPromise = axios.get('markData.json')
const App = () => {
    return (
        <div>
            <header>
                <Navbar></Navbar>
                {/* <DaisyNav></DaisyNav> */}
            </header>
            <main >
                <Suspense fallback={<CircleLoader color='white'></CircleLoader>}>
                    <PricingOption PricingPromise={PricingPromise} ></PricingOption>
                </Suspense>

                <Suspense fallback={<RiseLoader color='white'></RiseLoader>}>
                    <MarkChart MarkPromise={MarkPromise}></MarkChart>
                </Suspense >

                <ResultChart></ResultChart>
            </main>
        </div>
    );
};

export default App;