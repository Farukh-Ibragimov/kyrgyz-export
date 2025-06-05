import { Footer } from '@widgets/footer';
import { Header } from '@widgets/header';
import { Outlet } from 'react-router-dom';

export const Layout = () => {
  
  return (

    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
};
