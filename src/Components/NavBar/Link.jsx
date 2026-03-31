import React from 'react';

const Link = ({route}) => {
    return (
        <li className='hover:bg-amber-700 px-3 ' >
            <a  href={route.path}>{route.name}</a>
        </li>
    );
};

export default Link;