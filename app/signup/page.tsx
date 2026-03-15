import Link from 'next/link';
import styles from '../components/auth.module.css'
import BackButton from "../components/backButton";
import Input from '../components/input';


export default function Signup (){

    const inputs = [
        {
            type: 'email',
            title : 'Email',
            placeholder: ''
        },
        {
            type: 'text',
            title : 'Username',
            placeholder: ''
        },
        {
            type: 'passsword',
            title : 'Password',
            placeholder: ''
        },
        {
            type: 'passsword',
            title : 'Confirm Password',
            placeholder: ''
        },
    ]

    return(
        <>
        
        <div className= {styles.container}>
            <BackButton/>
            <h1 className= {styles.title}>Create Your <br/><span>Relay</span> Account</h1>
            <p className= {styles.subtitle}>Join Relay now and start chatting with friends and family instantly.</p>
            <form className= {styles.form}>
                <div className= {styles.inputGroup}>
                    {inputs.map((input, index) =>(
                        <Input key={index} type= {input.type} title= {input.title} placeholder= {input.placeholder}/>
                    ))}
                </div>
            <div className= {styles.checkGroup}>
                <input type='checkbox' name='checkbox'/>
                <label htmlFor='checkbox'>I have read and agreed to the <span>Terms and Conditions</span> and <span>Privacy Policy</span></label>
            </div>
            <button className= {styles.confirmButton} type='submit'>Sign up</button>
            </form>
            <p className= {styles.footerQuestion}>Already have an account? <span><Link href = '/login'>Sign in Here</Link></span></p>
        </div>
        
        </>
    )
}