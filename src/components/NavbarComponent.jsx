import React, { useEffect, useState } from 'react'
import { IoSearch } from "react-icons/io5";
import '../styles/Navbar.css'
import { useNavigate } from 'react-router-dom';


const NavbarComponent = () => {

    const [active, setActive] = useState('Home');

    const navigate = useNavigate();

    const [search, setSearch] = useState('');

    const handleSearch = () =>{
        if (search){
            navigate(`/category/${search}`)
            setSearch('');
        }
    }

  return (

        <div className='navbar'>
            <div className='navbar__logo'>
                <h2  onClick={()=> {setActive("Home"); navigate("/")}} >SB News</h2>
            </div>
            <div className='navbar__links'>
                <p className={active === 'Home' ? 'active' : ''} onClick={()=> {setActive("Home"); navigate("/")}} >Home</p>
                <p className={active === 'General' ? 'active' : ''} onClick={()=> {setActive("General"); navigate("/category/general")}}>General</p>
                <p className={active === 'Technology' ? 'active' : ''} onClick={()=> {setActive("Technology"); navigate("/category/technology")}}>Technology</p>
                <p className={active === 'Politics' ? 'active' : ''} onClick={()=> {setActive("Politics"); navigate('/category/politics')}}>Politics</p>
                <p className={active === 'cricket' ? 'active' : ''} onClick={()=> {setActive("cricket"); navigate("/category/cricket")}}>cricket</p>
                <p className={active === 'Art & animation' ? 'active' : ''} onClick={()=> {setActive("Art & animation"); navigate("/category/art&animation")}}>Art & animation</p>
            </div>
            <div className="navbar__search">
                <input className='search-input' type="text" placeholder="Search" onChange={(e)=> setSearch(e.target.value)} value={search} />
                <IoSearch className='search-icon' onClick={()=> handleSearch()} />
            </div>
        </div>

  )
}

export default NavbarComponent