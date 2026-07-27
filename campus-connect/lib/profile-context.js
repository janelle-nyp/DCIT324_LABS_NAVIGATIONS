import { createContext, useContext, useState } from 'react';

const initialProfile = {
  name: 'Janelle',
  indexNumber: '10912345',
  programme: 'BSc Computer Science',
  level: '300',
  bio: 'Student leader interested in campus events and technology.',
};

const ProfileContext = createContext(null);

export function ProfileProvider({ children }) {
  const [profile, setProfile] = useState(initialProfile);

  return (
    <ProfileContext.Provider value={{ profile, setProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);

  if (!context) {
    throw new Error('useProfile must be used inside ProfileProvider');
  }

  return context;
}
