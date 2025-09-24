import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ApiFetching from './Components/ApiFetching'
import 'bootstrap/dist/css/bootstrap.min.css';
import NaavBar from './Components/NaavBar'
import FooTer from './Components/FooTer'


function App() {
  const [count, setCount] = useState(0)

  return (
    
    <div>
      <div>
        <NaavBar/>
      </div>
      <ApiFetching/>
      <div>
        <FooTer/>
      </div>
    </div>
  )
}

export default App
