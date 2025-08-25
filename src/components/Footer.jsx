import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-1 px-4 flex flex-col items-center gap-1 fixed bottom-0 w-full">
      <div className="logo font-bold text-2lg">
        <span className="text-green-700">&lt;</span>
        Pass
        <span className="text-green-700">OP/&gt;</span>
      </div>
      <div className="flex justify-center items-center gap-2 text-sm">
        Created with
        <img src="love.svg" alt="love" className="w-4 m-1 inline" />
        by Shanawaz
      </div>
    </footer>
  )
}

export default Footer
