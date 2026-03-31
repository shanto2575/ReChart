import React, { useState } from 'react';
import {Menu, X} from 'lucide-react'
import Link from './Link';

const navData = [
        { id: 1, name: "Home", path: "/" },
        { id: 2, name: "About", path: "/about" },
        { id: 3, name: "Services", path: "/services" },
        { id: 4, name: "Contact", path: "/contact" }
    ];
const Navbar = () => {
    const [open, setOpen] = useState(false)

    const links=navData.map(route => <Link key={route.id} route={route}></Link>)
    return (
        
        <nav className='flex justify-between mx-10 my-4'>
            <span className='flex' onClick={()=>setOpen(!open)}>
                {open ? <X className='md:hidden'></X> : <Menu className='md:hidden'/>}

                <ul className={`md:hidden absolute  duration-1000 ${open ? 'top-13' : '-top-40'} bg-amber-500`}>
                    {links}
                </ul>
                <h3 className='ml-5'>My Navbar</h3>
            </span>
            <ul className='md:flex hidden gap-10'>
                {
                    links
                }
            </ul>
            <h3>Sign in</h3>

            {/* <ul className='flex justify-center'>
                {
                    navData.map(route=><li className='mr-15 '> <a key={route.id} href={route.path}>{route.name}</a></li>)
                }
            </ul> */}
        </nav>
    );
};

export default Navbar;