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
import courses from "./data/courses"
import PopularCourses from './components/PopularCourses'

function App() {
  return  (
    <>
    <Header/>
    <main>
      <PageHeading />
      <PopularCourses courses={courses} />
      <section id="koolitused">
          <h2>Kõik koolitused</h2>
          <CategoriesList />
          <CourseList courses={courses} />
      </section>
    </main>
    <Footer />
    </>
  )
}

export default App