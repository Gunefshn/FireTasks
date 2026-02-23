import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import React, { useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { useUpdateTask } from '@/hooks/useUpdateTask';
import { useDeleteTask } from '@/hooks/useDeleteTask';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function EditTask() {
  const { height } = Dimensions.get('window');
  const {
    id,
    content: initialContent,
    completed: initialCompleted,
    createdAt,
  } = useLocalSearchParams<{
    id: string;
    content: string;
    completed: string;
    createdAt: string;
  }>();

  const [content, setContent] = useState(initialContent ?? '');
  const { mutate: updateTask, isPending: isUpdating } = useUpdateTask();
  const { mutate: deleteTask, isPending: isDeleting } = useDeleteTask();

  const handleSave = () => {
    if (!content.trim() || !id) return;
    updateTask(
      { id, completed: initialCompleted === 'true', content },
      {
        onSuccess: () => router.back(),
      }
    );
  };

  const handleDelete = () => {
    if (!id) return;
    deleteTask(id, {
      onSuccess: () => router.back(),
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-indigo-200">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1 items-center justify-center"
        style={{ padding: 16 }}>
        {/* Geri Butonu */}
        <TouchableOpacity
          onPress={() => router.back()}
          className="absolute left-6 top-6 h-10 w-10 items-center justify-center rounded-full"
          style={{ backgroundColor: 'rgba(255,255,255,0.6)' }}>
          <Ionicons name="arrow-back" size={20} color="#4338ca" />
        </TouchableOpacity>

        <View
          className="w-full rounded-3xl px-7 py-10"
          style={{ backgroundColor: 'rgba(255,255,255,0.5)', height: height * 0.5 }}>
          {/* Başlık */}
          <Text className="mb-6 text-center text-2xl font-bold text-indigo-900">Edit Task</Text>

          {/* Task Title Label + Input */}
          <Text className="mb-1 text-sm font-semibold text-indigo-700">Task Title</Text>
          <TextInput
            value={content}
            onChangeText={setContent}
            placeholder="Task Title"
            placeholderTextColor="#a5b4fc"
            className="mb-4 w-full rounded-2xl bg-white px-4 py-3.5 text-base text-indigo-900"
          />

          {/* Created At */}
          {createdAt ? (
            <Text className="mb-6 text-sm text-indigo-400">
              Created At: <Text className="font-semibold text-indigo-600">{createdAt}</Text>
            </Text>
          ) : null}

          {/* Save Changes Butonu */}
          <TouchableOpacity
            onPress={handleSave}
            disabled={isUpdating || !content.trim()}
            activeOpacity={0.85}
            className="mb-4 w-full items-center rounded-full py-4"
            style={{
              backgroundColor: '#7b2d8b',
              shadowColor: '#4a0072',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.45,
              shadowRadius: 8,
              elevation: 6,
              opacity: !content.trim() ? 0.5 : 1,
            }}>
            <Text className="text-base font-bold tracking-wide text-white">
              {isUpdating ? 'Saving...' : 'Save Changes'}
            </Text>
          </TouchableOpacity>

          {/* Delete Task Link */}
          <TouchableOpacity
            onPress={handleDelete}
            disabled={isDeleting}
            className="w-full items-center py-2">
            <Text className="text-base font-semibold text-red-400 underline">
              {isDeleting ? 'Deleting...' : 'Delete Task'}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
