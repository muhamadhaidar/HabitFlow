import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, Alert, StatusBar, ImageBackground } from 'react-native';
import { RootStackScreenProps } from '../navigation/types';
import { COLORS } from '../constants/colors';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome';

const LoginScreen = ({ navigation }: RootStackScreenProps<'Login'>) => {
  const [name, setName] = useState('');

  const handleLogin = () => {
    if (name.trim().length === 0) {
      Alert.alert('Error', 'Please enter your name');
      return;
    }
    navigation.replace('MainApp');
  };

  return (
    <ImageBackground source={require('../assets/bg.png')} style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
        <View style={styles.content}>
          
          {/* 🎯 PERUBAHAN DI SINI */}
          <Icon 
            name="check-circle" // 1. Ganti nama ikon menjadi lingkaran
            size={60} 
            color={COLORS.primary} 
            style={styles.icon} // 2. Tambahkan style untuk centering
          />
          {/* -------------------- */}

          <Text style={styles.title}>Welcome back!</Text>
          <Text style={styles.subtitle}>Sign in to continue your habit journey</Text>

          <Text style={styles.label}>Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your name"
            placeholderTextColor={COLORS.textSecondary}
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
          />
          
          <TouchableOpacity style={styles.buttonWrapper} onPress={handleLogin}>
            <LinearGradient
              colors={[COLORS.gradientStart, COLORS.gradientEnd]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.button}
            >
              <Text style={styles.buttonText}>Sign In</Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.footerLinks}>
            <TouchableOpacity>
              <Text style={styles.linkText}>Sign up</Text>
            </TouchableOpacity>
            <Text style={styles.linkSeparator}>|</Text>
            <TouchableOpacity>
              <Text style={styles.linkText}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'transparent' },
  content: { flex: 1, justifyContent: 'center', paddingHorizontal: 24 },
  
  // 🎯 TAMBAHKAN STYLE INI
  icon: {
    alignSelf: 'center', // Ini akan membuatnya di tengah
  },

  title: { fontSize: 32, fontWeight: 'bold', color: COLORS.textPrimary, marginTop: 32, marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 16, color: COLORS.textSecondary, marginBottom: 48, textAlign: 'center' },
  label: { fontSize: 14, fontWeight: '600', color: COLORS.textSecondary, marginBottom: 8, marginLeft: 4 },
  input: {
    backgroundColor: COLORS.inputBackground,
    width: '100%',
    borderRadius: 12,
    padding: 18,
    fontSize: 16,
    color: COLORS.textPrimary,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 24,
  },
  buttonWrapper: { marginTop: 16, shadowColor: COLORS.primary, shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 15, elevation: 10 },
  button: { width: '100%', padding: 20, borderRadius: 16, alignItems: 'center' },
  buttonText: { color: COLORS.textLight, fontSize: 16, fontWeight: 'bold' },
  footerLinks: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: 32 },
  linkText: { color: COLORS.primary, fontSize: 14, fontWeight: '600' },
  linkSeparator: { color: COLORS.border, marginHorizontal: 12 },
});

export default LoginScreen;