import { useMutation, useQueryClient } from '@tanstack/react-query';
import { db } from '@/services/firebaseConfig';
import { doc, updateDoc } from 'firebase/firestore';
import { useAsyncStorage } from './useAsyncStorage';
import { User } from 'firebase/auth';

export const useUpdateTask = () => {
  const queryClient = useQueryClient();
  const { value: user } = useAsyncStorage<User>('user');

  return useMutation({
   mutationFn: async ({ id, completed, content }: { id: string; completed: boolean; content: string }) => {
  if (!user?.uid) throw new Error('Kullanıcı bulunamadı');
  const taskRef = doc(db, 'users', user.uid, 'tasks', id);
  await updateDoc(taskRef, { completed, content });
},
    onSuccess: (_data) => {
      queryClient.invalidateQueries({
        queryKey: ['tasks', user?.uid],
      });
    },
  });
};
