import { useState, useEffect } from 'react'
import CrewmateCard from './components/CrewmateCard'
import supabase from './supabaseClient.js'
import './App.css'

function Gallery() {
    const [crewmates, setCrewmates] = useState([])

    useEffect(() => {
        const fetchCrewmates = async () => {
            const { data, error } = await supabase
            .from('crewmates')
            .select('*')
            .order('created_at', { ascending: false })
            if (error) {
                console.error(error)
            } else {
                setCrewmates(data)
            }
        }
            fetchCrewmates()
    }, [])
    
    return (
        <div className='gallery-container'>
            <h1>Gallery</h1> 

            <div className='gallery-crewmate-card-container'>
                {crewmates.map((crewmate) => (
                    <div key={crewmate.id} className='gallery-crewmate-card'>
                        <CrewmateCard name={crewmate.name} color={crewmate.color} id={crewmate.id}/>
                    </div>
                ))}
            </div>
        </div>
        
    )
}

export default Gallery