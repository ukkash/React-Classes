import React from 'react'
import { Link } from 'react-router-dom'

const Linkcomp = () => {
    return (
        <div>
            <Link to={'/'}>Home</Link>
            <Link to={'/Function'}>About</Link>
            <Link to={'/counter'}>Counter</Link>
        </div>
    )
}

export default Linkcomp