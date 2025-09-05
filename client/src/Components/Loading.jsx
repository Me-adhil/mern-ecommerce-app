import React, { useEffect } from 'react'
import { useAppContext } from '../Context/AppContext'
import { useLocation } from 'react-router-dom';

const Loading = () => {
    const {navigate}=useAppContext();
    let {search}=useLocation();
    const query=new URLSearchParams(search);
    const nextURL=query.get('next');
    useEffect(()=>{
        if (nextURL) {
            setTimeout(()=>{
                    navigate(`/${nextURL}`);
            },5000)
        }
    },[nextURL])

  return (
    <div className='flex h-screen justify-center items-center'>
        <div className='animate-spin rounded-full h-14 w-14 border-4 border-gray-300 border-t-primary '>

        </div>

    </div>
  )
}

export default Loading