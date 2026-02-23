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
import { router } from 'expo-router';
import { useAddTask } from '@/hooks/useAddTask';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function AddTask() {
  const { height } = Dimensions.get('window');
  const [content, setContent] = useState('');
  const { mutate: addTask, isPending } = useAddTask();

  const handleAdd = () => {
    if (!content.trim()) return;
    addTask(
      { content, completed: false, createdAt: new Date() },
      {
        onSuccess: () => {
          router.back();
        },
      }
    );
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
          className="w-full items-center justify-center rounded-3xl px-7 py-10"
          style={{ backgroundColor: 'rgba(255,255,255,0.5)', height: height * 0.4 }}>
          <Text className="mb-8 text-center text-2xl font-bold text-indigo-900">Add New Task</Text>

          <TextInput
            value={content}
            onChangeText={setContent}
            placeholder="Task Title"
            placeholderTextColor="#a5b4fc"
            className="mb-6 w-full rounded-2xl bg-white px-4 py-3.5 text-base text-indigo-900"
          />

          <TouchableOpacity
            onPress={handleAdd}
            disabled={isPending || !content.trim()}
            activeOpacity={0.85}
            className="w-full items-center rounded-full py-4"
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
              {isPending ? 'Creating...' : 'Create Task'}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
