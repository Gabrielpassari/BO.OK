import './Head.css';
import { Link } from 'react-router-dom'
import logo from '../../assets/logo.png'

export default function Head(){
    return(
        <>
        <div className='flex bg-emerald-500 p-6 justify-around items-center gap-20 '>
            <a href="#">
                <img src={logo} alt="logo" className='w-20'/>
            </a>

            <div className='hidden search-bar sm:flex text-emerald-500 bg-white p-2 rounded-3xl items-center appearance-none'>
                <input type="text" placeholder='Procurar' className='text-emerald-500'/>
                <div className='location'>
                    <button className='search-btn px-3 border-l-2 border-emerald-400'>
                    <ion-icon name="search-outline"></ion-icon>
                    </button>
                </div>
            </div>

            <div className='flex gap-4'>
                <div className='bg-white text-emerald-500 rounded-md py-2 px-3 cursor-pointer'>
                <a href="#">Entrar</a>
                </div>
                <div className='text-white py-2 px-3 cursor-pointer'>
                <a href="#">Cadastre-se</a>
                </div>
            </div>
        </div>
        </>
    )
}