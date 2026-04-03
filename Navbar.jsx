import React from 'react'
import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary bg-gradient px-4 shadow">
    
      <Link className="navbar-brand fw-bold fs-4" to="/">
        Flexx_Store
      </Link>

      
      <button 
        className="navbar-toggler" 
        type="button" 
        data-bs-toggle="collapse" 
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">

        <ul className="navbar-nav me-auto mb-2 mb-lg-0">

          <li className="nav-item">
            <Link className="nav-link active" to="/">Home</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/products">Products</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/card">Cart</Link>
          </li>

        </ul>

      </div>
    </nav>
  )
}

export default Navbar