import { User } from "firebase/auth";
import { useAsyncStorage } from "./useAsyncStorage"
import { useQuery } from "@tanstack/react-query";
import { Task } from "@/types/Task";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/services/firebaseConfig";

export const useTasks = () =>{
  const {value:user} = useAsyncStorage<User>('user');
  return useQuery<Task[]>({
    queryKey:['tasks',user?.uid],
    queryFn: async ()=>{
      if(!user?.uid){
        throw new Error("The user has not logged in yet.")
      }
      const tasksRef = collection(db,'users',user.uid,'tasks');
      const snapshot = await getDocs(tasksRef);
      const tasks = snapshot.docs.map((doc)=> ({
        id:doc.id,
        ...doc.data(),
      }));
      return tasks as Task[];
    },
  });
};