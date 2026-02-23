import { View, Text, FlatList, TouchableOpacity, StatusBar } from 'react-native';
import React from 'react';
import { useTasks } from '@/hooks/useTasks';
import { router } from 'expo-router';
import { useAsyncStorage } from '@/hooks/useAsyncStorage';
import { User } from 'firebase/auth';
import { useDeleteTask } from '@/hooks/useDeleteTask';
import { useSignout } from '@/hooks/useSignout';
import { Task } from '@/types/Task';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const Tasks = () => {
  const { data: tasks } = useTasks();
  const { mutate: deleteTask } = useDeleteTask();
  const { mutateAsync: signout } = useSignout();
  const { removeValue: removeUser } = useAsyncStorage<User>('user');

  const handleSignout = async () => {
    await signout();
    await removeUser();
    router.replace('/');
  };

  const formatDate = (date: any) => {
    if (!date) return '';
    const d = date?.toDate ? date.toDate() : new Date(date);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
    // Örnek çıktı: "Jan 5, 2025"
  };

  const renderTask = ({ item }: { item: Task }) => (
    <View
      className="mb-3 w-full flex-row items-center justify-between rounded-2xl bg-white px-4 py-4"
      style={{
        shadowColor: '#a78bfa',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 3,
      }}>
      {/* Sol: içerik + tarih */}
      <View className="flex-1">
        <Text className="text-base font-bold text-indigo-900">{item.content}</Text>
        <Text className="mt-0.5 text-xs text-indigo-400">{formatDate(item.createdAt)}</Text>
      </View>

      {/* Sağ: edit + delete ikonları */}
      <View className="ml-3 flex-row items-center gap-2">
        <TouchableOpacity
          onPress={() =>
            router.push({
              pathname: '/editTask',
              params: {
                id: item.id,
                content: item.content,
                completed: String(item.completed),
                createdAt: formatDate(item.createdAt),
              },
            })
          }
          className="h-8 w-8 items-center justify-center rounded-full bg-indigo-100">
          <Ionicons name="pencil-outline" size={15} color="#4338ca" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => deleteTask(item.id)}
          className="h-8 w-8 items-center justify-center rounded-full bg-red-100">
          <Ionicons name="trash-outline" size={15} color="#ef4444" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-indigo-200" edges={['top']}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View className="flex-row items-center justify-between px-5 pb-3 pt-2">
        <Text className="text-2xl font-bold text-indigo-900">My Tasks</Text>
        <TouchableOpacity
          onPress={handleSignout}
          className="h-10 w-10 items-center justify-center rounded-full"
          style={{ backgroundColor: 'rgba(255,255,255,0.6)' }}>
          <Ionicons name="log-out-outline" size={22} color="#4338ca" />
        </TouchableOpacity>
      </View>

      {/* Liste */}
      <View className="flex-1 px-5 pt-2">
        {tasks && tasks.length > 0 ? (
          <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            renderItem={renderTask}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 100 }}
          />
        ) : (
          <View className="flex-1 items-center justify-center">
            <Text className="text-base text-indigo-400">No tasks yet. Tap + to add one!</Text>
          </View>
        )}
      </View>

      <TouchableOpacity
        onPress={() => router.push('/addTask')}
        className="absolute bottom-8 right-6 h-16 w-16 items-center justify-center rounded-full"
        style={{
          backgroundColor: '#7b2d8b',
          shadowColor: '#4a0072',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.45,
          shadowRadius: 8,
          elevation: 8,
        }}>
        <Ionicons name="add" size={32} color="white" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Tasks;
