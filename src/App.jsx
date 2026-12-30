import { useState } from 'react'
import { useEffect } from 'react'
import './App.css'
import Profile from './Profile.jsx'
import Count from './Count.jsx'

//import UserDetails from './UserDetails.jsx'
//import viteLogo from './assets/vite.svg'

function App() {
  const [count, setCount] = useState(0)


  return (
    <>
    <Home />
    <Profile name="Gauri " age={21}/>
    <Count />

    </>
  )
}

export default App
