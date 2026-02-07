import { create } from "zustand";

interface IUser{
  name : string;
  setName : (name : string) => void;
}


const useUser = create<IUser>((set) => ({
  name : "",
  setName : (name) => set({name})
}))

export default useUser;