import axios from 'axios'
import {create} from 'zustand'
export const useStore = create((set,get)=>({
    //initial state
    visible : false,
    searchBar : false,
    url:'http://localhost:3000',
    activeLink : 'home',
    image_url:'./src/assets',

    //actions to update state
    toggleNav:()=>set((state)=>({visible:!state.visible})),
    toggleSearchBar:()=>set((state)=>({searchBar:!state.searchBar})),
    setActiveNav:(name)=>set({activeLink:name}),
    logIn:async (form)=>{
        
        try{
            if(!form.email || !form.password){
            return {success:false,message:"All fields are required"}
        }
        const url = get().url
       // 2. Correct Axios method and full backend URL
        const res = await axios.post(`${url}/user/login`, form);
            console.log(res.data);
            
        // 3. Return the actual data back to your component (e.g., user info or token)
        return { success: true, message: res.data.message };
        }catch(error){
        const errorMessage = error.response?.data?.message || "Something went wrong";
        return { success: false, message: errorMessage };
        }
    },
    signUp:async (form)=>{
       try{
        
         if(!form.name || !form.email || !form.password){
            return {success:false,data:"All fields are required"}
        }
        //send to backend
        const url = get().url
        const res = await axios.post(`${url}/user/signup`, form);
        return {success:true,message:res.data.mesage};
        
       }catch(error){
        
  return {
    success: false,
    message: error.response?.data?.message || "Something went wrong"
  };
    }},

}))