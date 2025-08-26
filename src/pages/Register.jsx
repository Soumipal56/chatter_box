import React, { useState } from 'react'
import { RiImageAddLine } from "react-icons/ri";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase";
import { doc, setDoc } from "firebase/firestore"; 
import { db } from "../firebase";
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
   const [err, setErr] = useState(false);
   const [loading, setLoading] = useState(false);
   const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault()
    const displayName = e.target[0].value;
    const email = e.target[1].value;
    const password = e.target[2].value;
    const file = e.target[3].files[0];
   
   try{
    setLoading(true);
    const res = await createUserWithEmailAndPassword(auth, email, password)

    let photoURL = "";

    if(file) {

    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "chatterbox");
    data.append("cloud_name", "dtomby5tr");

    const uploadedres = await fetch("https://api.cloudinary.com/v1_1/dtomby5tr/image/upload", {
      method: "POST",
      body: data,
    })

    const uploadedImageURL = await uploadedres.json();
    console.log("Cloudinary response:", uploadedImageURL);
    photoURL = uploadedImageURL.secure_url;
  }

     await updateProfile(res.user, {
        displayName,
        photoURL,
      });

    await setDoc(doc(db, "users", res.user.uid), {
      uid: res.user.uid,
      displayName,
      email,
      photoURL,
    })

    await setDoc(doc(db, "userChats", res.user.uid), {});
      navigate("/");
   } catch(err){
    setErr(true);
   } finally {
    setLoading(false);
   }}
  
  return (
    <div className='formContainer'>
        <div className='formWrapper'>
            <span className='logo'>Chatter Box</span>
            <span className='title'>Register</span>
            <form onSubmit={handleSubmit}>
                <input type='text' placeholder='Enter username' />
                <input type='email' placeholder='Enter email' />
                <input type='password' placeholder='Enter password' />
                <input style={{display: 'none'}} type='file' id='file'/>
                <label htmlFor='file'>
                  {
                    loading ? "Uploading..." : <RiImageAddLine style={{ fontSize: "24px" }} /> 
                  }
                   <span>Add an avatar</span>
                </label>
                <button>Sign Up</button>
                {err && <span>Something went wrong</span>}
            </form>    
            <p>Already have an account? <Link to="/login">Login</Link></p>
        </div>
    </div>
  )
}

export default Register