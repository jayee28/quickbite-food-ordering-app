import { useEffect, useState } from 'react'
const useOnlineStatus= ()=>{
    const [isOnline,setIsOnline] = useState(true);

    useEffect(()=>{
        window.addEventListener("online", (event) => {
            console.log("You are now connected to the network.");
            setIsOnline(true)
        });
        window.addEventListener("offline", (event) => {
            console.log("You are now connected to the network.");
            setIsOnline(false)
        });
    },[])
    return isOnline;
}


export default useOnlineStatus
