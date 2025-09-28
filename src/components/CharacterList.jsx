import { useQuery } from '@tanstack/react-query'
import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { fetchCharacter } from '../api'

function CharacterList() {
    const [params, setParams]=useSearchParams()

    const pageFromUrl=parseInt(params.get('page'))||1
    const [page, setPage]=useState(pageFromUrl)

    const {data, isLoading, error, refetch, isFetching}=useQuery({
        queryKey:['char',page],
        queryFn:()=>fetchCharacter(page),
        keepPreviousData:true
    })

    useEffect(()=>{
        setParams({page})
        localStorage.setItem('currentPage',page)

    },[page,setParams])

    console.log('data',data)

    const handlePrevButton=()=>{
        return setPage((prev)=>prev-1)
    }

    const handleNextButton=()=>{
        setPage((prev)=>prev+1)
    }

    if(isLoading) return <div>loading...</div>
    if(error) return <div>error...</div>
    
  return (
    <>
    <div>CharacterList</div>
    <ul>
    {data && data.results && data.results.map(char=>(
        char.name && <li key={char.id}>
            <Link to={`/${char.id}`}>{char.name}</Link>
        </li>
    )

  )}
  <div>
    <button onClick={()=>handlePrevButton()} disabled={page===1}>prev</button>
    <span>page {page} of {data?.info?.pages}</span>
    <button onClick={()=>handleNextButton()} disabled={page===data?.info?.pages}>next</button>
  </div>
  </ul>
  </>
  )
}

export default CharacterList