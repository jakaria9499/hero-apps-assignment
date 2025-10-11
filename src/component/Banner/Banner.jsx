import { FaGooglePlay } from "react-icons/fa";
import { FaAppStoreIos } from "react-icons/fa";
import heroImg from "../../assets/hero.png"
import { Link } from "react-router";

const Banner = () => {
    return (
        <div>
            <div className="text-[##001931] font-bold text-center space-y-5 mt-10 px-2">
                <h1 className="text-5xl">We Build</h1>
                <h1 className="text-5xl"><span className="text-[#9F62F2]">Productive</span> Apps</h1>
                <p className="text-[#627382] text-sm font-normal">At HERO.IO , we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.<br></br> Our goal is to turn your ideas into digital experiences that truly make an impact.</p>
                <div className="flex gap-5 justify-center ">
                    <Link to="https://play.google.com/store"><button className="btn shadow-lg"><FaGooglePlay /> Google Play</button></Link>
                    <Link to="https://www.apple.com/store"><button className="btn shadow-lg"><FaAppStoreIos /> App Store</button></Link>
                </div>
                <div className="flex justify-center items-center">
                    <img src={heroImg} alt="" />
                </div>
            </div>
            <div className="bg-linear-to-br from-[#632EE3] to-[#9F62F2] text-white py-15 px-2">
                <h2 className="text-4xl max-md:text-3xl max-sm:text-2xl font-bold text-center mb-5">Trusted by Millions, Built for You</h2>
                <div className="flex justify-center gap-10 max-sm:gap-5">
                    <div className="text-center space-y-2">
                        <p className="text-sm">Total Downloads</p>
                        <p className="text-5xl max-md:text-4xl max-sm:text-3xl font-bold">29.6M</p>
                        <p className="text-sm">21% more than last month</p>
                    </div>
                    <div className="text-center space-y-2">
                        <p className="text-sm">Total Reviews</p>
                        <p className="text-5xl max-md:text-4xl max-sm:text-3xl font-bold">906K</p>
                        <p className="text-sm">46% more than last month</p>
                    </div>
                    <div className="text-center space-y-2">
                        <p className="text-sm">Active Apps</p>
                        <p className="text-5xl max-md:text-4xl max-sm:text-3xl font-bold">132+</p>
                        <p className="text-sm">31 more will Launch</p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Banner;