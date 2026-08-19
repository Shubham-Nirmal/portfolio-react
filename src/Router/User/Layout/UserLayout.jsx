
import { Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
import Navbar from '../../../components/Navbar/Navbar';
import Footer from '../../../components/Footer/Footer';

const UserLayout = () => {
   const darkMode = useSelector((state) => state.mainSlice.darkMode);

   useEffect(() => {
      document.documentElement.classList.toggle('dark', darkMode);
      document.body.style = `font-family: 'Poppins', sans-serif; transition: background-color 0.5s, color 0.5s;`;
   }, [darkMode]);

   return (
         <div>
               <header>
                  <Navbar />
               </header>

               <main className='mt-16 sm:mt-20'>
                  <Outlet />
               </main>
               <footer>
                  <Footer />
               </footer>
         </div>
   );
}

export default UserLayout;
