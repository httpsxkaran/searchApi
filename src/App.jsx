import React, { useContext } from 'react'
import {userData} from "./context/UserContext"
import FakeApi from './componenets/FakeApi'
import WeatherApi from './componenets/WeatherApi'

function App() {
  const {name, age, course,} = useContext(userData)
  return (
    <div>{name }{age}{course}
    {/* <FakeApi></FakeApi> */}
    <WeatherApi></WeatherApi>
    </div>
  )
}

export default App