import React from 'react'
import NavBar from '../Components/NavBar'
import { Outlet } from 'react-router'

export default function MainLayout() {
  return (
    <div>
      <NavBar/>
      <Outlet/>
      </div>
  )
}
