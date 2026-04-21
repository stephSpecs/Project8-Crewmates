import { Link } from 'react-router-dom'
import { colorImages } from '../colorImages.js'
import '../App.css'

function CrewmateCard({ name, color, id }) {
    
    return (
        <div className='crewmate-card-container'>
            <div className='crewmate-card'>
                <Link to={`/crewmate/${id}`}>
                    <h3>{name}</h3>
                    <img src={colorImages[color]} alt={`${color} crewmate`} className='crewmate-card-img'/>
                    <p>Color: {color}</p>
                </Link>
            </div>
        </div>

        

    )
}

export default CrewmateCard