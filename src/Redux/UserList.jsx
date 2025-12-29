import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUsers } from './UserSlice'

const UserList = () => {

    const dispatch = useDispatch()

    const { users, loading, error } = useSelector((state) => state.users)
    

    useEffect(() => {
        dispatch(fetchUsers())
    }, [dispatch])

    return (
        <div>
            {loading && <p>Loading...</p>}

            {error && <p>Error: {error}</p>}

            <ul>
                {users.map((user) => <li key={user.id}>{user.name}</li>)}
            </ul>
        </div>
    )
}

export default UserList