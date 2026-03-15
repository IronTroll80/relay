'use client'

import Image from 'next/image'
import styles from './onboarding.module.css'
import { useState } from 'react'
import Link from 'next/link'

export default function Onboarding (){

    const [active, setActive] = useState(1)

    const circles = []
    for (let i = 0; i < 4; i++){
    circles.push(<div key={i} className= {i+1 === active ? `${styles.active}` : `${styles.inactive}` }></div>)
    }

    const onboardContent = [
        {
            title: 'Welcome to',
            span: 'Relay',
            subtitle: ' A simple place to chat in real time. Join rooms, send messages, and connect instantly.'
        },
        {
            title: 'Messages That Happen Instantly',
            span: '',
            subtitle: `WebSocket-powered chat. No refresh needed. Every message appears the moment it's sent.`
        },
        {
            title: 'Join Interesting Conversations',
            span: '',
            subtitle: `Explore Chat Rooms. Jump into different rooms and chat with people who share the same interests.`
        },
        {
            title: `Connect and See Who's Online`,
            span: '',
            subtitle: `Connect with people and know when people are active and join the conversation.`
        },
    ]
    
    const current = onboardContent[active - 1]

    return(
        <>
        
        <div className= {styles.container}>
            <button className= {styles.skip}>Skip</button>
            <div className= {styles.body}>
                <Image src={'/logoNoText.png'} alt='Logo' width={52} height={47}/>
                <div className= {styles.text} key={active}>
                    <h1>{current.title} <br/><span>{current.span}</span></h1>
                    <p>{current.subtitle}</p>
                </div>
                <div className= {styles.circles}>
                    {circles}
                </div>
                <button className= {styles.pageButton} onClick={()=>{active < 4 && setActive(active + 1)}}>
                   {active < 4 ? 'Next' : <Link href={'/signup'}>Sign Up</Link>} 
                </button>
            </div>
        </div>
        
        </>
    )
}