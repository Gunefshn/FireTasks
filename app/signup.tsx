import {
  View,
  Text,
  KeyboardAvoidingView,
  TouchableOpacity,
  TextInput,
  Platform,
  Dimensions,
} from 'react-native';
import React, { useState } from 'react';
import { useSignUp } from '@/hooks/useSignup';
import { useAsyncStorage } from '@/hooks/useAsyncStorage';
import { User } from 'firebase/auth';
import { router } from 'expo-router';
import { FirebaseError } from 'firebase/app';
import { SafeAreaView } from 'react-native-safe-area-context';

const Signup = () => {
  const { height } = Dimensions.get('window');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { mutateAsync: signup, isPending: isSignupPending, isError, error, reset } = useSignUp();
  const {
    value: user,
    saveValue: saveUser,
    isLoading: isUserLoading,
  } = useAsyncStorage<User>('user');

  const handleSignup = async () => {
    signup({ email, password })
      .then(async (user) => {
        if (user) {
          await saveUser(user);
          router.replace('/tasks');
        }
      })
      .catch((error: FirebaseError) => {
        alert(error.message);
      });
  };

  if (isUserLoading) {
    return <Text className="text-lg font-bold">Loading...</Text>;
  }

  if (user) {
    router.replace('/tasks');
  }

  return (
    <SafeAreaView className="flex-1 bg-indigo-200">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1 items-center justify-center"
        style={{ padding: 16 }}>
        <View
          className="w-full items-center justify-center rounded-3xl px-7 py-10"
          style={{ backgroundColor: 'rgba(255,255,255,0.5)', height: height * 0.5 }}>
          {/* Başlık */}
          <Text className="mb-2 mt-2 text-center text-3xl font-bold text-indigo-900">Welcome</Text>
          <Text className="mb-8  text-center text-xl text-indigo-700">Create An Account</Text>

          {/* Email Input */}
          <TextInput
            value={email}
            onChangeText={(text) => {
              setEmail(text);
              reset();
            }}
            placeholder="Email"
            placeholderTextColor="#a5b4fc"
            keyboardType="email-address"
            autoCapitalize="none"
            className="mb-3 w-full rounded-2xl bg-white px-4 py-3.5 text-base text-indigo-900"
          />

          {/* Password Input */}
          <TextInput
            value={password}
            onChangeText={(text) => {
              setPassword(text);
              reset();
            }}
            placeholder="Password"
            placeholderTextColor="#a5b4fc"
            secureTextEntry
            className="mb-6 w-full rounded-2xl bg-white px-4 py-3.5 text-base text-indigo-900"
          />
          {/* Hata Mesajı */}
          {isError && (
            <Text className="mb-3 w-full text-sm text-red-500">
              {(error as FirebaseError).code === 'auth/email-already-in-use'
                ? 'This email address already exists. Please log in.'
                : (error as FirebaseError).message}
            </Text>
          )}
          {/* Sign Up Butonu */}
          <TouchableOpacity
            onPress={handleSignup}
            disabled={isSignupPending}
            activeOpacity={0.85}
            className="w-full items-center rounded-full py-4"
            style={{
              backgroundColor: '#7b2d8b',
              shadowColor: '#4a0072',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.45,
              shadowRadius: 8,
              elevation: 6,
            }}>
            <Text className="text-base font-bold tracking-wide text-white">
              {isSignupPending ? 'Signing up...' : 'Sign Up'}
            </Text>
          </TouchableOpacity>

          {/* Log In Link */}
          <View className="mt-6 flex-row justify-center">
            <Text className="text-sm text-indigo-400">Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/')}>
              <Text className="text-sm font-semibold text-indigo-600">Sign In</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Signup;
