import errorPageImg from '../../assets/error-404.png';

const PageNotFound = () => {
    return (
        <div >
            <div className='space-y-4 my-10 py-10 flex flex-col justify-center items-center'>
                <img className='w-80 mx-auto' src={errorPageImg} alt="" />
                <h1 className='text-[#83868a] text-center text-4xl max-sm:text-3xl font-bold'>Oops, page not found!</h1>
                <p className='text-[#627382] text-center'>The page you are looking for is not available.</p>
                <button className='px-6 py-3 rounded-lg mx-auto text-white bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-white '>Go Back!</button>
            </div>
        </div>
    );
};

export default PageNotFound;