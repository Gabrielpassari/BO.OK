import React from 'react';
import Head from '../components/Head'; // O Head agora é autônomo
import Capa from '../components/Capa';
import Paralax from '../components/Paralax';
import Footer from '../components/Footer';

export default function Home() {
  // ✅ REMOVIDO: O useState para 'profile'.
  // ✅ REMOVIDO: O useEffect que chamava 'getProfile'.
  // ✅ REMOVIDO: A função 'handleLogout'.

  // O componente Home agora é simples e limpo.
  return (
    <div className="flex flex-col min-h-screen"> 
    
      {/* O Head não precisa mais de props! Ele pega tudo do AuthContext. */}
      <Head /> 

      <main>
        <Capa />
        <Paralax />
      </main>
      
      <Footer />

    </div>
  );
}