'use client'

import { useState } from 'react'
import BackButton from '../components/backButton'
import Input from '../components/input'
import styles from './forgot.module.css'
import Image from 'next/image'
import Link from 'next/link'

export default function Forgot (){


    const [stage, setStage] = useState(1)

    const content = [
        {
            title: 'Forgot Password',
            subtitle: 'Don’t Worry, We’ll Send a Recovery code to Your Email to get you back in',
            inputs: [
                {
                    type: 'email',
                    title: 'Email',
                    placeholder: ''
                }
            ]
        },
        {
            title: 'Password Reset',
            subtitle: 'We’ve Sent an OTP to your email at johnsteezo@gmail.com',
            inputs: [
                {
                    type: 'otp',
                    title: 'OTP',
                    placeholder: ''
                }
            ]
        },
        {
            title: 'Set New Password',
            subtitle: 'Ensure to set a strong and easy to remember password',
            inputs: [
                {
                    type: 'password',
                    title: 'Password',
                    placeholder: ''
                },
                {
                    type: 'password',
                    title: 'Confirm Password',
                    placeholder: ''
                }
            ]
        },
    ]

    const active = content [stage - 1]

    return(
        <>
        
        <div className= {styles.container}>
            <BackButton/>
            {/* <h1 className= {styles.title}>{active.title}</h1>
            <p className= {styles.subtitle}>{active.subtitle}</p>
            <div className= {styles.form}>
                {
                    active.inputs.map((input, index)=>(
                        <Input key = {index} type= {input.type} title= {input.title} placeholder= {input.placeholder}/>
                    ))
                }
                <button className= {styles.confirmButton} onClick={()=>{stage < 3 && setStage(stage + 1)}}>Next</button>
            </div> */}
            <div className= {styles.complete}>
            <Image src = '/success.svg' width = {200} height = {200} alt = 'Success'/>
            <h1>Password Succesfully Changed</h1>
            <p>You have Succesfully Changed Your Password</p>
            <button className= {styles.confirmButton}><Link href = '/login'>Back to Login</Link></button>
            </div>
        </div>
        
        </>
    )
}