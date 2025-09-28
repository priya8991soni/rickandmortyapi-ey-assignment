export async function fetchCharacter(page=1) {
    try{
        const res= await fetch(`https://rickandmortyapi.com/api/character?page=${page}`)
        return res.json()
    }
    catch(error){
        throw new Error('faild to fetch')
    }
    
}

export async function fetchCharacterById(id){
    try{
        const res=await fetch(`https://rickandmortyapi.com/api/character/${id}`)
        return res.json()

    }
    catch(err){
        throw new Error('faild to fetch')
    }
}