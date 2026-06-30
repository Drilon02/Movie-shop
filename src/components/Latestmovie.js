import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Card from './Card'
import { Link } from 'react-router-dom'

function Latestmovie() {
    const [movies, setMovies] = useState()

    useEffect(() => {
        axios.get('https://api.themoviedb.org/3/discover/movie?api_key=3e52e2f5350ae60de5e2fc58e818d2a0')
        .then(response =>  {
            if(response.status === 200){
                setMovies(response.data.results.slice(0, 8))
            }
        })
    }, [])
    return (
    <div className='my-12 container mx-auto'>
        <h2 className='mb=12 text-2xl text-center font-bold uppercase'>Latest Movie</h2>
        <div className='grid grid-cols-4 gap-8'>
        {
            movies && movies.map(movie => <Card key={movie.id} {... movie}/> )
        }
        </div> 
        
            <div className='mt-12 flex justify-center'>
                <button className="px-6 py-2 font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-gray-700 rounded-lg hover:bg-gray-500 focus:outline-none focus:ring-opacity-80">
            <Link to="/shop"> Next Page </Link> 
            </button>
            </div>

    </div>
    )
}

export default Latestmovie