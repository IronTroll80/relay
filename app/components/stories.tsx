'use client'

import Image from 'next/image'
import styles from './stories.module.css'
import { useState } from 'react'

export default function Stories (){

    const stories = [
        {
            image: '/user.png',
            name: 'Zeehao',
            views: '1.2M',
            likes: 600,
            shares: 190,
        },
        {
            image: '/user.png',
            name: 'Zeehao',
            shares: 190,
            likes: 600,
            views: '1.2M'
        },{
            image: '/user.png',
            name: 'Zeehao',
            shares: 190,
            likes: 600,
            views: '1.2M'
        },{
            image: '/user.png',
            name: 'Zeehao',
            shares: 190,
            likes: 600,
            views: '1.2M'
        },{
            image: '/user.png',
            name: 'Zeehao',
            shares: 190,
            likes: 600,
            views: '1.2M'
        },
    ]

    const [liked, setLiked] = useState(false)
        const likeIcon = <svg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path d="M6.1999 2.80005C4.1015 2.80005 2.3999 4.60805 2.3999 6.83765C2.3999 11.3 9.5999 16.4 9.5999 16.4C9.5999 16.4 16.7999 11.3 16.7999 6.83765C16.7999 4.07525 15.0983 2.80005 12.9999 2.80005C11.5119 2.80005 10.2239 3.70885 9.5999 5.03205C8.9759 3.70885 7.6879 2.80005 6.1999 2.80005Z" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>
        const shareIcon = <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M3.19995 12.8033V13.6001C3.19995 14.2366 3.45281 14.8471 3.90289 15.2972C4.35298 15.7472 4.96343 16.0001 5.59995 16.0001H13.6C14.2365 16.0001 14.8469 15.7472 15.297 15.2972C15.7471 14.8471 16 14.2366 16 13.6001V12.8001M9.59995 12.4001V3.6001M9.59995 3.6001L12.4 6.4001M9.59995 3.6001L6.79995 6.4001" stroke="white" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                            </svg>

    const [showModal, setShowModal] = useState(false)

    return(
        <>
        
        <div className= {styles.container}>
            <div className= {styles.header}>
                <div>
                    <h1>Stories</h1>
                    <p>Check Out All Posts From Your Friends</p>
                </div>
                <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7.35965 25.1999C5.94605 25.1999 4.80005 24.0239 4.80005 22.5719V12.0095C4.80005 11.2115 5.15405 10.4555 5.76005 9.95754L12.8004 4.17594C13.2503 3.80344 13.816 3.59961 14.4 3.59961C14.9841 3.59961 15.5498 3.80344 15.9996 4.17594L23.0388 9.95754C23.646 10.4555 24 11.2115 24 12.0095V22.5719C24 24.0239 22.8541 25.1999 21.4405 25.1999H7.35965Z" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                    <path d="M11.4001 25.2V18.6C11.4001 17.9634 11.653 17.353 12.1031 16.9029C12.5532 16.4528 13.1636 16.2 13.8001 16.2H15.0001C15.6367 16.2 16.2471 16.4528 16.6972 16.9029C17.1473 17.353 17.4001 17.9634 17.4001 18.6V25.2"  stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
                  </svg>
            </div>
            {/* <div className= {styles.nav}>
                <button></button>
            </div> */}
            <div className= {styles.stories}>
                {stories.map((story, index)=>(
                    <>
                    {showModal && <div className= {styles.modal}>
                        <div className= {styles.user}>
                            <div>
                                <Image src = {story.image} alt='user' width={30} height={30}/>
                                <h3>{story.name}</h3>
                            </div>
                            <p onClick={()=>{setShowModal(false)}}>
                                X
                            </p>
                        </div>
                        <div className= {styles.modalContent}>
                            <Image src={'/post.jpg'} alt='image' fill/>
                        </div>
                        <div className= {styles.interact}>
                            <button onClick={()=>{setLiked(!liked)}} className= {liked ? styles.active: styles.inactive}>
                                {likeIcon}
                                <p>{story.likes}</p>
                            </button>
                            <button>
                                {shareIcon}
                                <p>{story.shares}</p>
                            </button>
                        </div>
                    </div>}
                    <div className= {styles.story} key={index} onClick={()=>{setShowModal(true)}}>
                    <div className= {styles.overlay}>
                        <div>
                            <Image src = {story.image} alt='user' width={30} height={30}/>
                            <h3>{story.name}</h3>
                        </div>
                        <p>{story.views} views</p>
                    </div>
                    
                </div>
                </>
                ))}
            </div>
            
        </div>
        
        </>
    )
}