import { Outlet } from 'react-router';
import NavBar from '../../component/NavBar/NavBar'
import Footer from '../../component/Footer/Footer'


const Root = () => {
    return (
        <div className='max-w-[1600px] mx-auto'>
            <NavBar></NavBar>
            <Outlet></Outlet>
            <Footer></Footer>

        </div>
    );
};

export default Root;