import { Routes, Route } from 'react-router-dom'

import Head from './components/Head'
import Capa from './components/Capa'
import Paralax from './components/Parallax'
import TestComments from './pages/testcoment'

export default () => {
    return (
        <Routes>
            <Route path='/' element={Head()} />
            <Route path='/capa' element={Capa()} />
            <Route path='/paralax' element={Paralax()} />
            <Route path='/comentarios' element={<TestComments />} />
        </Routes>
    )
}