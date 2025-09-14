import React from 'react'
import { Route, Routes } from 'react-router'
import Layout from './pages/protected/layout/layout'
import Products from './pages/protected/products/products'
import Orders from './pages/protected/orders/orders'
import Other from './pages/protected/other/other'
import Login from './pages/auth/login/login'
import Dashboard from './pages/protected/dashboard/dashboard'
import Add from './pages/protected/add/add'
import Brand from './pages/protected/brand/brand'
import Subcategory from './pages/protected/subcategory/subcategory'
import Edit from './pages/protected/edit/edit'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Layout/>}>
        <Route index element={<Login/>}/>
        <Route path='products' element={<Products/>}/>
        <Route path='orders' element={<Orders/>}/>
        <Route path='other' element={<Other/>}/>
        <Route path='dash' element={<Dashboard/>}/>
        <Route path='add' element={<Add/>}/>
        <Route path='brand' element={<Brand/>}/>
        <Route path='sub' element={<Subcategory/>}/>
        <Route path='edit/:id' element={<Edit/>}/>
      </Route>
    </Routes>
  )
}

export default App