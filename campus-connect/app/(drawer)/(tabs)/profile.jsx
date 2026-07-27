import { Pressable, StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { useProfile } from '../../../lib/profile-context';

export default function Profile() {
  const { profile } = useProfile();

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Profile</Text>
      <Text>Name: {profile.name}</Text>
      <Text>Index Number: {profile.indexNumber}</Text>
      <Text>Programme: {profile.programme}</Text>
      <Text>Level: {profile.level}</Text>
      <Text>Bio: {profile.bio}</Text>

      <Pressable style={styles.button} onPress={() => router.push('/edit-profile')}>
        <Text style={styles.buttonText}>Edit Profile</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 12,
    padding: 20,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 26,
    fontWeight: '700',
  },
  button: {
    alignItems: 'center',
    marginTop: 12,
    padding: 14,
    borderRadius: 8,
    backgroundColor: '#2364aa',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
});
