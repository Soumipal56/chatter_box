import React,{ useState } from 'react'
import { collection, query, where, getDocs, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { AuthContext } from '../context/AuthContext';
import { useContext } from 'react';
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { IoSearchSharp } from "react-icons/io5";

const Search = () => {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [err, setErr] = useState(false);

  const {currentUser} = useContext(AuthContext);

  const handleSearch = async ()=>{
    const q = query(collection(db, "users"), where("displayName", "==", username));
    
    try{
      const querySnapshot = await getDocs(q);
      let foundUser = null;
      querySnapshot.forEach((docSnap) => {
        foundUser = docSnap.data();
      });
      setUser(foundUser);
      if (!foundUser) setErr(true);
    }catch(err){
      setErr(true);
    }
  }

  const handleKey = (e) => {
    e.code === "Enter" && handleSearch();
  }

  const handleSelect = async () => {
    const combinedId = currentUser.uid > user.uid ? currentUser.uid + user.uid : user.uid + currentUser.uid;
    try{
      const res = await getDoc(doc(db, "chats", combinedId));

      if(!res.exists()){
        //create a chat in chats collection
        await setDoc(doc(db, "chats", combinedId), {messages: []});

        //create user chats
        await updateDoc(doc(db, "userChats", currentUser.uid),{
          [ combinedId + ".userInfo"]:{
            uid: user.uid,
            displayName: user.displayName,
            photoURL: user.photoURL,
          },
          [combinedId + ".date"]: serverTimestamp(),
        });

        await updateDoc(doc(db, "userChats", user.uid),{
          [combinedId + ".userInfo"]:{
            uid: currentUser.uid,
            displayName: currentUser.displayName,
            photoURL: currentUser.photoURL,
          },
          [combinedId + ".date"]: serverTimestamp(),
        });
      }
    }catch(err){
      console.log(err);
    }
    setUser(null);
    setUsername("");
  }
  return (
    <div className='search'>
        <div className='searchForm'>
            <IoSearchSharp />
            <input type="text" placeholder='Search Coversations...' onKeyDown={handleKey} onChange={(e) => setUsername(e.target.value)} value={username}/>
        </div>
        {err && <span>User not found!</span>}
        {user && <div className='userChat' onClick={handleSelect}>
           <img src={user.photoURL} alt="" />
            <div className='userChatInfo'>
                <span>{user.displayName}</span>
            </div>
        </div>}
    </div>
  )
}

export default Search