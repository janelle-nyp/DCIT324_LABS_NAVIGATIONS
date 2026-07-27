import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import { useProfile } from '../lib/profile-context';

const EditProfile = () => {
  const { profile, setProfile } = useProfile();
  const [name, setName] = useState(profile.name);
  const [bio, setBio] = useState(profile.bio);
  const [programme, setProgramme] = useState(profile.programme);

  const saveProfile = () => {
    setProfile((currentProfile) => ({
      ...currentProfile,
      name,
      bio,
      programme,
    }));
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Edit Profile</Text>

      <Text style={styles.label}>Name</Text>
      <TextInput value={name} onChangeText={setName} style={styles.input} />

      <Text style={styles.label}>Bio</Text>
      <TextInput
        value={bio}
        onChangeText={setBio}
        style={[styles.input, styles.multiline]}
        multiline
      />

      <Text style={styles.label}>Programme</Text>
      <TextInput value={programme} onChangeText={setProgramme} style={styles.input} />

      <Pressable style={styles.button} onPress={saveProfile}>
        <Text style={styles.buttonText}>Save</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 10,
    padding: 24,
    backgroundColor: '#fff',
  },
  heading: {
    marginBottom: 16,
    fontSize: 28,
    fontWeight: '700',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#bbb',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  multiline: {
    minHeight: 96,
    textAlignVertical: 'top',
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

export default EditProfile;
