import { View, Text, StyleSheet, Pressable } from 'react-native';
import React from 'react';
import { router } from 'expo-router';

const Welcome = () => {
  return (
    <View style={styles.main}>
      <Text style={styles.title}>Campus Connect</Text>
      <Pressable style={styles.button} onPress={() => router.push('/(drawer)/(tabs)/home')}>
        <Text style={styles.buttonText}>Get Started</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    color: 'blue',
    fontSize: 30,
    fontWeight: '700',
  },
  main: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 30,
  },
  button: {
    padding: 15,
    borderRadius: 30,
    backgroundColor: '#73a3a6',
  },
  buttonText: {
    fontWeight: '600',
  },
});

export default Welcome;
