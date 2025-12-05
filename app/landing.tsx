import React, { useState } from 'react';
import { View, StyleSheet, Image, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { TextInput, Button, Text, HelperText, useTheme } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';
import { Link } from 'expo-router';
import Colors from '@/constants/Colors';
import { useColorScheme } from '@/components/useColorScheme';

export default function LandingScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signIn } = useAuth();
  const colorScheme = useColorScheme();
  const theme = useTheme();

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError('');
      await signIn(email, password);
    } catch (e) {
      setError('Login failed. Please check your credentials.');
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroSection}>
            {/* Placeholder for a logo or school image */}
            <View style={styles.logoPlaceholder}>
                <Text style={styles.logoText}>KA</Text>
            </View>
            <Text style={styles.schoolName}>Knowledge Academy</Text>
            <Text style={styles.tagline}>Excellence in Education Management</Text>
        </View>

        <View style={styles.loginCard}>
            <Text variant="titleLarge" style={styles.loginTitle}>Welcome Back</Text>
            <Text style={styles.loginSubtitle}>Sign in to your dashboard</Text>

            <TextInput
                label="Email Address"
                value={email}
                onChangeText={setEmail}
                mode="outlined"
                autoCapitalize="none"
                keyboardType="email-address"
                style={styles.input}
                left={<TextInput.Icon icon="email" />}
            />
            
            <TextInput
                label="Password"
                value={password}
                onChangeText={setPassword}
                mode="outlined"
                secureTextEntry
                style={styles.input}
                left={<TextInput.Icon icon="lock" />}
            />

            {error ? <HelperText type="error" visible={!!error}>{error}</HelperText> : null}

            <Button 
                mode="contained" 
                onPress={handleLogin} 
                loading={loading} 
                disabled={loading}
                style={styles.button}
                contentStyle={styles.buttonContent}
            >
                Sign In
            </Button>
            
            <View style={styles.footerLinks}>
               <Text style={styles.footerText}>Forgot Password? Contact Administration</Text>
            </View>
        </View>

        <View style={styles.footer}>
            <Text style={styles.copyright}>© 2025 Knowledge Academy SaaS. All rights reserved.</Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logoPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 16,
    backgroundColor: '#3b82f6', // Primary Blue
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
  },
  schoolName: {
    fontSize: 32,
    fontWeight: '800',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
    color: '#64748b',
    textAlign: 'center',
  },
  loginCard: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 30,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    maxWidth: 500,
    width: '100%',
    alignSelf: 'center',
  },
  loginTitle: {
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 24,
    color: '#1e293b',
    marginBottom: 8,
  },
  loginSubtitle: {
    textAlign: 'center',
    color: '#64748b',
    marginBottom: 30,
  },
  input: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  button: {
    marginTop: 10,
    borderRadius: 12,
    backgroundColor: '#3b82f6',
  },
  buttonContent: {
    paddingVertical: 8,
  },
  footerLinks: {
    marginTop: 20,
    alignItems: 'center',
  },
  footerText: {
      color: '#94a3b8',
      fontSize: 14,
  },
  footer: {
    marginTop: 40,
    alignItems: 'center',
  },
  copyright: {
    color: '#94a3b8',
    fontSize: 12,
  },
});
