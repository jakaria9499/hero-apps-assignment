import logoImg from "../../assets/logo.png";

const Loading = () => {
    return (
        <div className="w-full h-[50rem] flex justify-center items-center">
            <p className='text-6xl font-black text-gray-300 flex animate-bounce animate-ping'>L <span className="w-20 mx-5">< img className="animate-spin" src={logoImg} alt="" /></span> OADING</p>
        </div>
    );
};

export default Loading;