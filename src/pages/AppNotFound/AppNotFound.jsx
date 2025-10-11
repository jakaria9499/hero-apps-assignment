import { Link } from 'react-router';
import errorImg from '../../assets/App-Error.png'

const AppNotFound = () => {
    return (
        <div >
            <div className='space-y-4 my-10 py-10 flex flex-col justify-center items-center'>
                <img className='w-80 mx-auto' src={errorImg} alt="" />
                <h1 className='text-[#8f9194] text-center text-4xl max-sm:text-3xl font-bold'>OPPS!! APP NOT FOUND</h1>
                <p className='text-[#627382] text-center'>The App you are requesting is not found on our system.  please try another apps</p>
                    <button className='px-6 py-3 rounded-lg mx-auto text-white bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white '>Go Back!</button>
            </div>
        </div>
    );
};

export default AppNotFound;