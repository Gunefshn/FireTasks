import { auth } from "@/services/firebaseConfig"
import { Auth } from "@/types/Auth"
import { useMutation } from "@tanstack/react-query"
import { FirebaseError } from "firebase/app"
import { signInWithEmailAndPassword, User } from "firebase/auth"

export const useSignin = () =>{
  return useMutation<User,FirebaseError,Auth>({
    mutationFn: async({email,password}:Auth)=>{
      const userCredential = await signInWithEmailAndPassword(auth,email,password);
      const user = userCredential.user;
      return user;
    },
  });
};