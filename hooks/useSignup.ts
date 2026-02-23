import { auth, db } from '@/services/firebaseConfig';
import { Auth } from '@/types/Auth';
import {useMutation} from '@tanstack/react-query';
import { FirebaseError } from 'firebase/app';
import { createUserWithEmailAndPassword, User } from 'firebase/auth';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';

export const useSignUp= ()=>{
  return useMutation<User,FirebaseError,Auth>({
    mutationFn: async({email,password}:Auth) =>{
      const userCredential = await createUserWithEmailAndPassword(auth,email,password);
      const user = userCredential.user;
      const usersRef = collection(db,'user');
      await addDoc(usersRef,{
        email:user.email,
        uid: user.uid,
        createdDate:serverTimestamp()
      })
      return user;
    }
  })
}