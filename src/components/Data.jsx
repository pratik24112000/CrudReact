import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteApi, getApi } from '../features/apliSlice'
import { Link } from 'react-router-dom'

const Data = () => {

    const dispatch = useDispatch()
    const { data, isLoading, error } = useSelector((state) => state.api)

    const mode = useSelector((state) => state.mode)

    useEffect(() => {
        dispatch(getApi())
    }, [dispatch])


    if (isLoading) {
        return (
            <div className="vh-100 d-flex align-items-center justify-content-center">
                <div className="spinner-border text-danger" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>

        )
    }


    return (
        <>
            {
                error && (
                    <div style={{ color: 'red', marginTop: "10px" }}>
                        <strong>Error:</strong>{error}
                    </div >
                )
            }
            <table className={`table table-${mode ? "dark" : "light"}  table-hover `}>
                <thead>
                    <tr className='text-center'>
                        <th>Age</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th colSpan={2}>Modification</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        data.map((e, i, a) => {
                            return (
                                <tr key={e.id} className='text-center'>
                                    <td>{e.age}</td>
                                    <td>{e.name}</td>
                                    <td>{e.email}</td>
                                    <td><button onClick={() => dispatch(deleteApi(e.id))} className='btn btn-danger'>Delete</button></td>
                                    <td>
                                        <button className='btn btn-warning'>
                                            <Link to={`/edit/${e.id}`} style={{ textDecoration: "none", color: "white" }}>Update</Link>
                                        </button>
                                    </td>

                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        </>
    )
}

export default Data