import './Paralax.css'
import { Link } from 'react-router-dom'
import livro2 from '../../assets/livro2.png'
import livro3 from '../../assets/livro3.png'
import livro4 from '../../assets/livro4.png'
import livro5 from '../../assets/livro5.png'

export default function Capa(){
    return(
        <>
        <br />
        <section className='paralax'></section>
        <br />
        <div>
            <h1 className='text-3xl text-emerald-500 px-20'>Principais escolhas</h1>
            <br />
            <ul className='flex justify-center gap-10'>
                <li><img src={livro2} alt="livro2" className='w-50'/></li>
                <li><img src={livro3} alt="livro3" className='w-50'/></li>
                <li><img src={livro4} alt="livro4" className='w-50'/></li>
                <li><img src={livro5} alt="livro5" className='w-50'/></li>
            </ul>
        </div>
        </>
    )
}