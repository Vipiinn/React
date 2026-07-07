import React from 'react'
import Card from './components/Card.jsx'

const App = () => {
  return (
    <div className='parent'>
      
      <Card user='Aman' age={18} img='https://plus.unsplash.com/premium_photo-1778573142747-8332b2c8fc4b?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDExMHxDRHd1d1hKQWJFd3x8ZW58MHx8fHx8'/>

      <Card user='Vipin' age={21} img='https://images.unsplash.com/photo-1775253110805-63e642cd79a1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDg4fENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D'/>

      <Card user='Aditya' age={24} img='https://plus.unsplash.com/premium_photo-1776362963936-be710e06eaa0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDE2NXxDRHd1d1hKQWJFd3x8ZW58MHx8fHx8'/>
      
    </div>
  )
}

export default App
