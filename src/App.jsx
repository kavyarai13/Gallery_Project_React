import React, { useState, useEffect } from 'react'
import axios from 'axios'

const App = () => {
  const [userData, setUserData] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 30

  const getData = async () => {
    try {
      const response = await axios.get('https://picsum.photos/v2/list?page=2&limit=90')
      setUserData(response.data)
    } catch (error) {
      console.error("Error fetching data:", error)
    }
  }

  useEffect(() => {
    getData()
  }, [])

  // Calculate slice indices for the current page
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentItems = userData.slice(startIndex, startIndex + itemsPerPage)

  let printUserData = 'No User Available'
  if (currentItems.length > 0) {
    printUserData = currentItems.map(function (elem, idx) {
      return (
        <div key={elem.id || idx}>
          <a href={elem.url} target="_blank" rel="noopener noreferrer">
            <div className="h-40 w-44 overflow-hidden rounded-xl bg-amber-50" >
              <img className='h-full w-full object-cover' src={elem.download_url} alt=" " />
            </div>
            <h2 className="text-center mt-1 text-sm font-semibold max-w-44 truncate">{elem.author}</h2>
          </a>
        </div>
      )
    })
  }

  const handleReload = () => {
    setCurrentPage(1)
    getData()
  }

  return (
    <div className='bg-black overflow-auto h-screen p-4 text-white flex flex-col justify-between'>
      <div>
        <div className='flex justify-between items-center mb-4'>
          <div className='flex items-center gap-3'>
            <h1 className='text-xl font-bold'>Image Gallery</h1>
            {userData.length > 0 && (
              <span className='bg-zinc-800 text-amber-400 text-xs px-2.5 py-1 rounded-full font-bold border border-zinc-700'>
                Page {currentPage} of 3
              </span>
            )}
          </div>
          <button 
            onClick={handleReload}
            className='bg-green-600 active:scale-95 py-2 px-4 rounded font-bold cursor-pointer hover:bg-green-500 transition-colors'>
            Reload
          </button> 
        </div>
        
        <div className='flex flex-wrap gap-4 justify-center'>
          {printUserData}
        </div>
      </div>

      {userData.length > 0 && (
        <div className='flex flex-col items-center gap-2 mt-8 pb-4'>
          <div className='text-sm text-gray-400'>
            Page {currentPage} of 3
          </div>
          <div className='flex justify-center gap-4'>
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className='bg-amber-400 text-sm cursor-pointer active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed text-black rounded px-4 py-2 font-bold hover:bg-amber-300 transition-colors'>
              Prev
            </button>
            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, 3))}
              disabled={currentPage === 3}
              className='bg-amber-400 text-sm cursor-pointer active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed text-black rounded px-4 py-2 font-bold hover:bg-amber-300 transition-colors'>
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App

