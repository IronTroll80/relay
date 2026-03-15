'use client'
import Image from 'next/image'
import styles from './post.module.css'
import { useState } from 'react'

interface PostProps{
    userImg: string,
    username: string,
    time: string,
    content: React.ReactNode,
    image?: string,
    likes: number,
    shares: number,
}

export default function ({userImg, username, time, content, image, likes, shares}: PostProps){


    const [liked, setLiked] = useState(false)
    const likeIcon = <svg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6.1999 2.80005C4.1015 2.80005 2.3999 4.60805 2.3999 6.83765C2.3999 11.3 9.5999 16.4 9.5999 16.4C9.5999 16.4 16.7999 11.3 16.7999 6.83765C16.7999 4.07525 15.0983 2.80005 12.9999 2.80005C11.5119 2.80005 10.2239 3.70885 9.5999 5.03205C8.9759 3.70885 7.6879 2.80005 6.1999 2.80005Z" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
    const shareIcon = <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M3.19995 12.8033V13.6001C3.19995 14.2366 3.45281 14.8471 3.90289 15.2972C4.35298 15.7472 4.96343 16.0001 5.59995 16.0001H13.6C14.2365 16.0001 14.8469 15.7472 15.297 15.2972C15.7471 14.8471 16 14.2366 16 13.6001V12.8001M9.59995 12.4001V3.6001M9.59995 3.6001L12.4 6.4001M9.59995 3.6001L6.79995 6.4001" stroke="white" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>

    return(
        <>
        
        <div className= {styles.container}>
            <div className= {styles.header}>
                <div>
                    <Image src = {userImg} alt='user' width={30} height={30}/>
                    <p>{username}</p>
                </div>
                <span>{time}</span>
            </div>
            <div className= {styles.postContent}>
                {content}
                {image ?<div className = {styles.imageContainer}>
                     <Image src = {image} alt='post' fill/>
                </div>: ''}
                <div className= {styles.interact}>
                    <button onClick={()=>{setLiked(!liked)}} className= {liked ? styles.active: styles.inactive}>
                        {likeIcon}
                        <p>{likes}</p>
                    </button>
                    <button>
                        {shareIcon}
                        <p>{shares}</p>
                    </button>
                </div>
            </div>
        </div>
        
        
        </>
    )
}