import Link from 'next/link';
import styles from '../components/auth.module.css'
import BackButton from "../components/backButton";
import Input from '../components/input';


export default function Login (){

    const inputs = [
        {
            type: 'email',
            title : 'Email',
            placeholder: ''
        },
        {
            type: 'passsword',
            title : 'Password',
            placeholder: ''
        }
    ]

    return(
        <>
        
        <div className= {styles.container}>
            <BackButton/>
            <h1 className= {styles.title}>Welcome Back <br/> to <span>Relay</span></h1>
            <p className= {styles.subtitle}>Sign In to continue chatting with friends and family.</p>
            <form className= {styles.form}>
                <div className= {styles.inputGroup}>
                    {inputs.map((input, index) =>(
                        <Input key={index} type= {input.type} title= {input.title} placeholder= {input.placeholder}/>
                    ))}
                </div>
                <p className= {styles.forgotPassword}><Link href={'/forgot-password'}>Forgot Password</Link></p>
            <button className= {styles.confirmButton} type='submit'>Log in</button>
            </form>
            <p className= {styles.footerQuestion}>Don't have an account? <span><Link href = '/signup'>Sign up Here</Link></span></p>
        </div>
        
        </>
    )
}