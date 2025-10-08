import logoImg from "../../assets/logo.png"
import { TiThMenu } from "react-icons/ti";
import { FaGithub } from "react-icons/fa";
import { Link } from 'react-router';

const NavBar = () => {
    const Links = <>
        <Link to='/'><li className='m-2'>Home</li></Link>
        <Link to='/apps'><li className='m-2'>Apps</li></Link>
        <Link to='/installation'><li className='m-2'>Installation</li></Link>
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
                        <div abIndex={0} role="button">
                            {Links}
                        </div>
                    </ul>
                </div>
                <Link to="/" className="flex items-center ml-6 max-sm:ml-2">
                    <img className="h-8 mr-2" src={logoImg} alt="" />
                    <a className=" text-xl">HERO.IO</a>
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