import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import image from './assets/create.png'
import { colorImages, colorNames } from './colorImages.js'
import supabase from './supabaseClient.js'
import './App.css'

function CreateCrewmate() {
    const [name, setName] = useState('')
    const [color, setColor] = useState('pink')
    const [speed, setSpeed] = useState('')
    const [role, setRole] = useState('')
    const navigate = useNavigate()


    const crewmateDatabase = async () => {
        const { error } = await supabase
        .from('crewmates')
        .insert([{ name: name, color: color, speed: speed, role: role}])
        console.log({ name, color, speed, role })
            if (error) {
                console.error(error)
            } else {  
                setName('')
                setColor('')
                setSpeed('')
                setRole('')
                navigate('/gallery')
            }
    }

        return (
            <div>
                <div className="create-img-container">
                    <img src={image} alt='create crewmate' className='create-img'/>
                </div>
                <div className="create-form">
                    <h3>Create a Crewmate!</h3>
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

                    <button onClick={crewmateDatabase}>Create</button>
                </div>
            </div>
        )
}

export default CreateCrewmate