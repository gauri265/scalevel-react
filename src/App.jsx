import { useState } from 'react'
import './App.css'
import Home from './Home'
import Profile from './Profile'
import UserDetails from './UserDetails'

function App() {
  const [count, setCount] = useState(0)
  // Keep track of which page is open: 'home' or 'userdetails'
  const [page, setPage] = useState('home')

  if (page === 'userdetails') {
    return <UserDetails onBack={() => setPage('home')} />
  }

  return (
    <>
     <Home
       count={count}
       setCount={setCount}
       onOpenUserDetails={() => setPage('userdetails')}
     />
     <Profile/>
    </>
  )
}

export default App