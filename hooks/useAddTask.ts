import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useAsyncStorage } from "./useAsyncStorage";
import { User } from "firebase/auth";
import { Task } from "@/types/Task";
import { addDoc, collection } from "firebase/firestore";
import { db } from "@/services/firebaseConfig";

export const useAddTask = () =>{
  const queryClient = useQueryClient();
  const{value:user}=useAsyncStorage<User>('user');
  return useMutation({
    mutationFn: async(task:Omit<Task,'id'>) =>{
      if(!user?.uid){
        throw new Error ("User not found");
      }
      const tasksRef = collection(db,'users',user.uid,'tasks');
      await addDoc(tasksRef,{
        ...task,
         createdAt: new Date(),
      });
    },
    onSuccess: ()=>{
      queryClient.invalidateQueries({
        queryKey:['tasks', user?.uid],
      });
    },
  });
};