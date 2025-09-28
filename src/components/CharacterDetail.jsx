import { useQuery } from '@tanstack/react-query'
import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { fetchCharacterById } from '../api'

function CharacterDetail() {
    const {id}=useParams()
    const navigate=useNavigate()

    const {data, isLoading,error}=useQuery({
        queryKey:['character',id],
        queryFn:()=>fetchCharacterById(id),
        enabled:!!id
    })
    console.log('detailpage',data)
    if(isLoading) return <div>loading...</div>
    if(error) return <div>error...</div>
  return (
    <div >
        <button onClick={()=>navigate(-1)}>back</button>
        <h2>{data.name}</h2>
        <img src={data.image} alt={data.name}/>
        <p>gender: {data.gender}</p>
        <p>species: {data.species}</p>
        <p>status: {data.status}</p>
    </div>
  )
}

export default CharacterDetail