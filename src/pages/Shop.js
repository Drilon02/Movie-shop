import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Card from '../components/Card'

function Shop() {
    const [page, setPage] = useState(1)
    const [movies, setMovies] = useState()

    useEffect(() => {
      axios.get(`https://api.themoviedb.org/3/discover/movie?api_key=3e52e2f5350ae60de5e2fc58e818d2a0&page=${page}`)
      .then(Response => {
        if(Response.status === 200) {
          setMovies(Response.data.results)
        }
      })
    }, [page])

    const handleSearch = e => {
      const search = e.target.value


      switch(e.keyCode) {
        case 13:
        axios.get(`https://api.themoviedb.org/3/search/movie?api_key=3e52e2f5350ae60de5e2fc58e818d2a0&query=${search}`)
        .then(Response => {
          if(Response.status === 200) {
            setMovies(Response.data.results)
          }
          })
        break
      }
    }

    const handlePrevButtonClick = e => {
      setPage(page =>(page > 1) ? page-=1 : 1) 
      }
    

    const handleNextButtonClick = e => {
      setPage(page => page += 1)
    }

  return (
    <div className='container mx-auto my-12' >
      <div className='flex justify-between items-center bg-slate-500 p-5'>
      
        <div className="relative">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none">
                <path d="M21 21L15 15M17 10C17 13.866 13.866 17 10 17C6.13401 17 3 13.866 3 10C3 6.13401 6.13401 3 10 3C13.866 3 17 6.13401 17 10Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>
            </svg>
        </span>

        <input onKeyUp={handleSearch} className="w-full py-3 pl-10 pr-4 text-gray-700 bg-white border rounded-md dark:bg-gray-900 dark:text-gray-300 dark:border-gray-600 focus:border-blue-400 dark:focus:border-blue-300 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-40" type="search" name="search" placeholder='Search by movie title' />
    </div>

        <div className='flex items-center gap-4'>
          <button onClick={handlePrevButtonClick} className="bg-white dark:bg-gray-900 dark:border-gray-700 dark:hover:bg-gray-800 rounded-lg hover:bg-gray-100 duration-300 transition-colors border px-8 py-2.5">Prev</button>
          <span className='font-bold text-xl'>{page}</span>
          <button onClick={handleNextButtonClick} className="bg-white dark:bg-gray-900 dark:border-gray-700 dark:hover:bg-gray-800 rounded-lg hover:bg-gray-100 duration-300 transition-colors border px-8 py-2.5">Next</button>
        </div>
        </div>
        <div className='grid grid-cols-4 gap-6 mt-12'>
          {movies && movies.map(movie => <Card key={movie.id}{...movie} />)}
        </div>
    </div>
  )
}

export default Shop