import React from 'react'
import ProductList from './components/ProductList'

function App() {
  return (
    <div className="app-root">
      <header className="site-header">
        <div className="container header-inner">
          <h1 className="site-title">ShopVista</h1>
          <p className="site-subtitle">Handpicked items — clean PLP demo for Appscrip</p>
        </div>
      </header>

      <main className="container main-content" role="main">
        <h2 className="visually-hidden">Product Listing</h2>
        <ProductList />
      </main>

      <footer className="site-footer">
        <div className="container">
          <small>© {new Date().getFullYear()} ShopVista — Built By Tanmay Nagawade</small>
        </div>
      </footer>
    </div>
  )
}

export default App
