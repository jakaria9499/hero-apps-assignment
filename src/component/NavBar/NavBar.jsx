import logoImg from "../../assets/logo.png"
import { TiThMenu } from "react-icons/ti";
import { FaGithub } from "react-icons/fa";
import { Link, NavLink } from 'react-router';
import './navBar.css';

const NavBar = () => {
    const Links = <>
        <NavLink to='/'><li className='m-2 font-semibold'>Home</li></NavLink>
        <NavLink to='/apps'><li className='m-2 font-semibold'>Apps</li></NavLink>
        <NavLink to='/installation'><li className='m-2 font-semibold'>Installation</li></NavLink>
    </>
    return (
        <div className="navbar bg-base-100 shadow-sm bg-white">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden ">
                        <TiThMenu />
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        <div>
                            {Links}
                        </div>
                    </ul>
                </div>
                <Link to="/" className="flex items-center ml-6 max-sm:ml-2">
                    <img className="h-8 mr-2" src={logoImg} alt="" />
                    <span className=" text-xl">HERO.IO</span>
                </Link>
                
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1">
                    {Links}
                </ul>
            </div>
            <div className="navbar-end  ">
                <Link to="https://github.com/jakaria9499"  className="btn bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white rounded-lg"><FaGithub /> Contribute</Link>
            </div>
        </div>
    );
};

export default NavBar;