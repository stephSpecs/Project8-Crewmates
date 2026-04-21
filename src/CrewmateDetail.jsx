import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { colorImages } from './colorImages.js'
import supabase from './supabaseClient.js'
import './App.css'

function CrewmateDetail() {
    const [crewmate, setCrewmate] = useState(null)
    const { id } = useParams()

    useEffect(() => {
        const fetchCrewmate = async () => {
            const { data, error } = await supabase
            .from('crewmates')
            .select('*')
            .eq('id', id)

            if (error) {
                console.error(error)
            } else {
                setCrewmate(data[0])
            }
        }

        fetchCrewmate()
    }, [id])

    if (!crewmate) return <p>Loading...</p>

    return (
        <div className='crewmate-detail-container'>
            <h1>Crewmate Detail</h1>
        
                <div className='crewmate-detail'>
                    <h3>{crewmate.name}</h3>
                    <img src={colorImages[crewmate.color]} alt={`${crewmate.color} crewmate`} className='crewmate-detail-img'/>
                    <p>Color: {crewmate.color}</p>
                    <p>Speed: {crewmate.speed}</p>
                    <p>Role: {crewmate.role}</p>
                    <p>Created At: {new Date(crewmate.created_at).toLocaleString()}</p>
                    <Link to={`/edit/${crewmate.id}`}>Edit Crewmate</Link>
                </div>
        </div>

    )
}

export default CrewmateDetail