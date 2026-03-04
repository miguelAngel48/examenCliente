import { Outlet, Link } from 'react-router-dom'
import './App.css'

function App() {

  return (
    <>
      <Link to="/meteoritos" style={{ fontSize: "40px", margin: "auto" }}> Meteoritos </Link >
      <main className='Content'>
        <Outlet />
      </main>
    </>
  )

}

export default App
