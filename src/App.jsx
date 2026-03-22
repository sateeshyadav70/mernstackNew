import Navbar from './component/Navbar'
import './App.css'
import {Routes, Route } from 'react-router-dom'
import AddTask from './component/AddTask'
import List from './component/list'
import UpdatTask from './component/updatTask'; 
function App() {
  return (
    <>
    <Navbar/> 
    <Routes>
      <Route path="/" element={<List/>}/>
      <Route path="/add" element={<AddTask/> }/>
       <Route path="/update/:id" element={<UpdatTask/> }/>
    </Routes>
      </>
  )
}
export default App
