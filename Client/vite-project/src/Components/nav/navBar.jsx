import '../nav/navBar.css'

import { Link } from 'react-router-dom'

function NavBar() {

    return (
        <>

        <nav>
            <div className='  px-4 flex items-between justify-between bg-[#181F34]  py-4 '>
                <span>
                    <h1 className='px-4 font-medium text-white'>Notify</h1>
                </span>
                <span>
                    <span className='px-4 font-medium text-white'>Home</span>
                    <span className='px-4 font-medium text-white'>About</span>
                    <span className='px-4 font-medium text-white'>Contact</span>
                    <span className='px-4 font-medium text-white'>Blog</span>
                </span>
                <span>
                    <span className='px-2'>
                        <Link to='/login' className='bg-sky-200 px-5 py-1 font-bold text-black inline-block'>Login</Link>
                    </span>

                    <span className='px-2'>
                        <Link to='/signup' className='bg-sky-200 px-5 py-1 font-bold text-black inline-block'>Sign Up</Link>
                    </span>
                </span>
            </div>
        </nav>

        </>
    )
}

export default NavBar