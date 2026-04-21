import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import CreateCrewmate from './CreateCrewmate'
import CrewmateDetail from './CrewmateDetail'
import EditCrewmate from './EditCrewmate'
import Gallery from './Gallery'
import Home from './Home'
import './App.css'

function App() {

    return (
        <Router>
            <NavBar />
                <Routes>
                    <Route path='/' element={<Home />}/>
                    <Route path='/gallery' element={<Gallery />}/>
                    <Route path='/create' element={<CreateCrewmate />}/>
                    <Route path='/crewmate/:id' element={<CrewmateDetail />}/>
                    <Route path='/edit/:id' element={<EditCrewmate />}/>
                </Routes>
        </Router>
    )
}

export default App