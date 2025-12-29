import React from 'react'
import './Navbar.css'
import { Link, Outlet } from 'react-router-dom'


const Navbar = () => {
    return (
        <div>
            <div className='main'>
                <p>Logo</p>

                <div className='sub'>
                    <Link to={'counter'} className='link'>Home</Link>
                    <Link to={'Function'} className='link'>About</Link>
                    <Link to={'hook'} className='link'>Contact</Link>
                </div>

            </div>

            <Outlet />
        </div>
    )
}

export default Navbar