import React from 'react'
import './Dashboard.css'
import { Link, Outlet } from 'react-router-dom'

const Dashboard = () => {
    return (
        
            <div className='dashboard'>
            <div className='dash-name'>
                <p>Logo</p>

                <div className='sub-dash'>
                    <Link to={'counter'} className='link'>Home</Link>
                    <Link to={'Function'} className='link'>About</Link>
                    <Link to={'hook'} className='link'>Contact</Link>

                </div>
               
            </div>
            <div className='dash-content'>
                <Outlet/>
                
            </div>
           </div> 
        
    )
}

export default Dashboard