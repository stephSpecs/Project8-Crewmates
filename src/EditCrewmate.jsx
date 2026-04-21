import { useState, useEffect } from 'react'
import supabase from './supabaseClient.js'
import { useParams, useNavigate } from 'react-router-dom'
import { colorImages, colorNames } from './colorImages.js'
import './App.css'

function EditCrewmate() {
    const [name, setName] = useState('')
    const [color, setColor] = useState('')
    const [speed, setSpeed] = useState('')
    const [role, setRole] = useState('')
    const { id } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        const fetchCrewmate = async () => {
            const { data, error } = await supabase
            .from('crewmates')
            .select('*')
            .eq('id', id)
            
            if (error) {
                console.error(error)
            } else {
                setName(data[0].name)
                setColor(data[0].color)
                setSpeed(data[0].speed)
                setRole(data[0].role)

            }
        }
        fetchCrewmate()
    }, [id])

    const crewmateDatabase = async () => {
        const { error } = await supabase
        .from('crewmates')
        .update({ name, color, speed, role })
        .eq('id', id)

        if (error) {
                console.error(error)
        } else {
                navigate('/gallery')
        }
    } 

    const deleteCrewmate = async () => {
        const { error } = await supabase
        .from('crewmates')
        .delete()
        .eq('id', id)

        if (error) {
            console.error(error)
        } else {
            navigate('/gallery')
        }
    }

    return (
        <div className='edit-crewmate-container'>
            <h1>Edit Crewmate</h1>
                <div className="create-form">
                    <h3>Create a Crewmate!</h3>
                    <p>hiiii</p>
                    <img src={colorImages[color]} alt={`${color} crewmate`} className='create-preview-img'/>
                    <input type='text' placeholder='Name' value={name} onChange={(e) => setName(e.target.value)} />

                    <select value={speed} onChange={(e) => setSpeed(e.target.value)}>
                        <option value="">Select Speed</option>
                        <option value="fast">Fast</option>
                        <option value="normal">Normal</option>
                        <option value="slow">Slow</option>
                    </select>
                    <select value={role} onChange={(e) => setRole(e.target.value)}>
                        <option value="">Select Role</option>
                        <option value="Crewmate">Crewmate</option>
                        <option value="Imposter">Imposter</option>
                        </select>

                    <h4>Choose a Color:</h4>
                    {colorNames.map((color => (
                        <div key={color} className='color-radio'>
                        <input type='radio' name='color' value={color} onChange={() => setColor(color)} />
                        <label>{color}</label>
                        </div>
                    )))}

                    <button onClick={crewmateDatabase}>Edit</button>
                    <button onClick={deleteCrewmate}>Delete</button>
                    
                </div>
        </div>
    )
}

export default EditCrewmate