import React, { useState } from 'react';
import './Signup.css';
import { Link } from 'react-router-dom';
import app from '../../Firebase.int';
import { createUserWithEmailAndPassword, getAuth } from 'firebase/auth';

const Signup = () => {
    const auth = getAuth(app);


    const [email,setEmail]=useState("");
    const [password,setPass]=useState("");

    const emailblue=e=>{
        setEmail(e.target.value);
    }
    const passblue=e=>{
        setPass(e.target.value);
    }

    const submit=event=>{
        createUserWithEmailAndPassword(auth,email,password)
        .then(result=>{
            const user=result.user;
            console.log(user);
        })
        .catch(error=>{
            console.log(error);
        })

        console.log(email,password);
        event.preventDefault();
    }


    return (
        <div className="maindics">
        <div className='svgis'>
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#FBBD23" fill-opacity="1" d="M0,224L34.3,208C68.6,192,137,160,206,170.7C274.3,181,343,235,411,266.7C480,299,549,309,617,304C685.7,299,754,277,823,224C891.4,171,960,85,1029,96C1097.1,107,1166,213,1234,245.3C1302.9,277,1371,235,1406,213.3L1440,192L1440,0L1405.7,0C1371.4,0,1303,0,1234,0C1165.7,0,1097,0,1029,0C960,0,891,0,823,0C754.3,0,686,0,617,0C548.6,0,480,0,411,0C342.9,0,274,0,206,0C137.1,0,69,0,34,0L0,0Z"></path></svg>
       </div>
       <h1 className='logintitle'>Sign up</h1>
       <div className='inputfild'>
        <form  onSubmit={submit} action="#">
           <input type="text" placeholder='Enter Your Name' required />
           <input onBlur={emailblue} type="email" placeholder='Enter Your Email' />
           <p className='text-red-500'  hidden>Wrong Email</p>
           <input onBlur={passblue} type="password" placeholder='Enter Your Password' required />
           <p className='text-red-500'  hidden>Wrong Email</p>
           <button className='mt-7 btn btn-primary loginbtn'>Sign up</button>
        </form>
            
           <p className='font-bold mt-7 ml-3'>Already have an Account? <Link to='/login' className='text '>Login</Link></p>
           <button className=' btn btn-primary mt-7 loginbtn'>Google</button>
           <button className=' btn btn-primary mt-8 loginbtn'>Facebook</button>
       </div>
      </div>
    );
};

export default Signup;