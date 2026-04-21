import home from './assets/home.png'
import './App.css'
function Home() {
    
    return (
        <div className="main-container">
            <div className='home-title'>
                <h1>Crewmate</h1>
                <p>Welcome to Among Us Crewmates!</p>
            </div>

            <div className="img-container">
                <img src={home} alt="crewmates" />
            </div>
        </div>
    )
}

export default Home