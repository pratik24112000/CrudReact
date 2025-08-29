import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { toggle } from '../features/modeSlice'
import { MdDarkMode } from "react-icons/md";
import { MdLightMode } from "react-icons/md";

const Navbar = () => {
    const mode = useSelector((state) => state.mode)
    const dispatch = useDispatch()

    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-light bg-light">
                <div className="container-fluid">
                    <a className="navbar-brand" href="#">Navbar</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link active" aria-current="page" to="/">Form</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/data">Data</Link>
                            </li>
                        </ul>
                        <div className="d-flex">
                            <button style={{ all: 'unset' }} className={`fs-3 text-${mode ? 'warning' : 'dark'}`} onClick={() => dispatch(toggle())} type="submit">{mode ? <MdLightMode /> : <MdDarkMode />}</button>
                        </div>
                    </div>
                </div>
            </nav>

        </>
    )
}

export default Navbar