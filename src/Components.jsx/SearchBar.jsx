import React from 'react'

const SearchBar = ({search,setSearch}) => {
    const onSearch=(e)=>{
       e.preventDefault();
       console.log('searching..');
    };
  return (
      <div className='h-20 bg-blue-950 flex justify-center items-center'>
        <form onSubmit={onSearch} className='flex items-center gap-4'>
          <input type='text' placeholder='Search Government Schemes....' className='w-96 h-12 px-4 rounded-lg outline-none border border-gray-300 text-blue-200'
          value={search}
          onChange={(e)=>setSearch(e.target.value)}>
          </input>
          <button type='submit ' className='h-12 px-6 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-100 transition duration-300'>Search

          </button>
        </form>
      </div>
  )
}

export default SearchBar