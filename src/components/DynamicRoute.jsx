import React from 'react'
import { useParams } from 'react-router-dom'

const DynamicRoute = () => {
    const { id } = useParams()
    return (
        <div>DynamicRoute
            User id {id}
        </div>
    )
}

export default DynamicRoute