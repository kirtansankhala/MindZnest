import React from 'react'
import Link from 'next/link'
import { useState,useEffect, useRef } from 'react';

const Navbar = () => {


  const [isModalOpen, setIsModalOpen] = useState(false);
  const searchModalRef = useRef();
  useEffect(() => {
    const checkIfClickedOutside = (e) => {
      if (
        isModalOpen &&
        searchModalRef.current &&
        !searchModalRef.current.contains(e.target)
      ) {
        setIsModalOpen(false);
      }
    };
    document.addEventListener("click", checkIfClickedOutside);
    return () => {
      document.removeEventListener("click", checkIfClickedOutside);
    };
  }, [isModalOpen]);
  

const enableSearchInput = ()=>{
    if(!isModalOpen){
      setIsModalOpen(!isModalOpen)

    }

  }

  return (
    <div className="w-100 FJC-AC-FDC bg-fff">
      <div className='nav'>
      <div className='logo'>

      </div>

<div className='FJC-AC-FDR'>
  
      <ul className='FJC-AC-FDR'>
        <li><Link href="/Finance" className="navL">Finance</Link></li>
        <li><Link href="/Geopolitics" className="navL">Geopolitics</Link></li>
        <li><Link href="/Sports" className="navL">Sports</Link></li>
        <li><Link href="/Hollywood" className="navL">Hollywood</Link></li>
        <li><Link href="/Tech" className="navL">Tech</Link></li>
        <li><Link href="/Nature" className="navL">Nature</Link></li>
        <li><Link href="/Food" className="navL">Food</Link></li>
      </ul>

      

</div>

<div className='FJC-AC-FDR'>
<div ref={searchModalRef}>
  <div className='wrapperSearchInput-parent FJC-AC-FDR'>
   <svg
                            aria-label="Search"
                            className="_8-yf5 mr-10"
                            color="#c39e6a"
                            fill="#c39e6a"
                            height="16"
                            role="img"
                            viewBox="0 0 24 24"
                            width="16"
                          >
                            <path
                              d="M19 10.5A8.5 8.5 0 1110.5 2a8.5 8.5 0 018.5 8.5z"
                              fill="none"
                              stroke="#c39e6a"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                            ></path>
                            <line
                              fill="#c39e6a"
                              stroke="#c39e6a"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              x1="16.511"
                              x2="22"
                              y1="16.511"
                              y2="22"
                            ></line>
                          </svg>
  <input 
                          className="w-100"
                          placeholder="Search"
                          name='search'
                          type="text"
                          onClick={enableSearchInput}
                        />
 
</div>

{isModalOpen && (

  <div className='FJC-AC-FDC'>




    <div className="arrow"></div>
                        <div className="search-modal" >
                          
                        </div>
  </div>
                      )}
</div>

      <Link href="/" className='btn mx-20'>Log In</Link>
</div>
    </div>
    </div>
  )
}

export default Navbar