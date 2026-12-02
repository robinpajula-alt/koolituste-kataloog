import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import CategoriesList from './components/CategoriesList'
import CourseList from './components/CourseList'
import PageHeading from './components/PageHeading'

function App() {
  return  (
    <>
    <Header/>
    <main>
      <PageHeading />
      <CategoriesList />
      <CourseList />
    </main>
    <Footer />
    </>
  )
}

export default App