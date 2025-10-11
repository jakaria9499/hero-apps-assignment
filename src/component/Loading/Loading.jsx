import logoImg from "../../assets/logo.png";

const Loading = () => {
    return (
        <div className="w-full h-[50rem] flex justify-center items-center">
            <p className='text-6xl max-sm:text-2xl font-black text-gray-300 flex animate-bounce animate-ping'>L <span className="w-20 max-sm:w-10 mx-5 max-sm:mx-2">< img className="animate-spin" src={logoImg} alt="" /></span> OADING</p>
        </div>
    );
};

export default Loading;