import {create} from 'zustand'
export const useStore = create((set)=>({
    //initial state
    visible : false,
    searchBar : false,
    activeLink : 'home',

    //actions to update state
    toggleNav:()=>set((state)=>({visible:!state.visible})),
    toggleSearchBar:()=>set((state)=>({searchBar:!state.searchBar})),
    setActiveNav:(name)=>set({activeLink:name}),
    logIn:(form)=>{
        if(!form.email || !form.name){
            return "All fields are required"
        }
        //send to backend
    },
    signUp:(form)=>{
        if(!form.nam || form.email || !form.password){
            return "All fields are required"
        }
        //send to backend
    }

}))