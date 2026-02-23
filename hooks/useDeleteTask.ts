import { User } from 'firebase/auth';
import { db } from '@/services/firebaseConfig';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteDoc, doc } from 'firebase/firestore';
import { useAsyncStorage } from './useAsyncStorage';

export const useDeleteTask = () => {
  const queryClient = useQueryClient();
  const { value: user } = useAsyncStorage<User>('user');

  return useMutation({
    mutationFn: async (id: string) => {
      if (!user?.uid) {
        throw new Error('Kullanıcı bulunamadı');
      }
      const taskRef = doc(db, 'users', user?.uid, 'tasks', id);
      await deleteDoc(taskRef);
    },

    onSuccess: () => {
      if (!user?.uid) {
        return;
      }
      queryClient.invalidateQueries({
        queryKey: ['tasks', user?.uid],
      });
    },
  });
};
