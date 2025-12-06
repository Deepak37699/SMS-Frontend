import React, { useState, useEffect } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { TextInput, Button, Text, HelperText, useTheme, Avatar } from 'react-native-paper';
import { useAuth } from '../context/AuthContext';
import { useLocalSearchParams, useRouter, Link } from 'expo-router';
import { getSchoolBySlug, School } from '../services/school';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [school, setSchool] = useState<School | null>(null);
  
  const { signIn } = useAuth();
  const theme = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams();

  useEffect(() => {
    const loadSchool = async () => {
        if (params.slug) {
            try {
                const schoolData = await getSchoolBySlug(params.slug as string);
                if (schoolData) {
                    setSchool(schoolData);
                }
            } catch (e) {
                console.error("Failed to load school context", e);
            }
        }
    };
    loadSchool();
  }, [params.slug]);

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError('');
      // Pass school context if needed (e.g. school.id)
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
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
            <TouchableOpacity onPress={() => router.push('/landing')} style={styles.backButton}>
                 <Text style={{color: theme.colors.primary}}>← Back to Home</Text>
            </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
            <View style={styles.logoSection}>
                {school ? (
                    <>
                        {school.logo ? (
                             <Avatar.Image size={80} source={{ uri: school.logo }} style={styles.logo} />
                        ) : (
                            <Avatar.Text size={80} label={school.name.substring(0, 2).toUpperCase()} style={styles.logo} />
                        )}
                        <Text style={styles.schoolName}>{school.name}</Text>
                        <Text style={styles.tagline}>Student & Staff Portal</Text>
                    </>
                ) : (
                    <>
                        <View style={[styles.logoPlaceholder, {backgroundColor: theme.colors.primary}]}>
                            <Text style={styles.logoText}>KA</Text>
                        </View>
                        <Text style={styles.schoolName}>Knowledge Academy</Text>
                        <Text style={styles.tagline}>Central Login</Text>
                    </>
                )}
            </View>

            <View style={styles.loginCard}>
                <Text variant="titleLarge" style={styles.loginTitle}>
                    Sign In
                </Text>
                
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
                <Text style={styles.copyright}>© 2025 Knowledge Academy SaaS.</Text>
            </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f7fa',
  },
  safeArea: {
      flex: 1,
  },
  header: {
      padding: 16,
  },
  backButton: {
      padding: 8,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
      marginBottom: 16,
      backgroundColor: '#3b82f6',
  },
  logoPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    elevation: 4,
  },
  logoText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
  },
  schoolName: {
    fontSize: 24,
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
    marginBottom: 24,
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
