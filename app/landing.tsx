import React, { useState, useRef } from 'react';
import { View, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Modal, SafeAreaView, Dimensions } from 'react-native';
import { Button, Text, useTheme, IconButton, Surface } from 'react-native-paper';
import { useRouter } from 'expo-router';
import SchoolSearch from '@/components/landing/SchoolSearch';
import NavBar from '@/components/landing/NavBar';
import { School } from '@/services/school';

export default function LandingScreen() {
  const [showSearch, setShowSearch] = useState(false);
  
  const theme = useTheme();
  const router = useRouter();
  
  // Refs for scrolling
  const scrollViewRef = useRef<ScrollView>(null);
  
  const [sectionLayouts, setSectionLayouts] = useState({
      home: 0,
      about: 0,
      contact: 0,
  });

  const handleSchoolSelect = (school: School) => {
      setShowSearch(false);
      // Redirect to login with school context
      router.push({ pathname: '/login', params: { slug: school.slug } });
  };

  const scrollToSection = (section: 'home' | 'about' | 'contact' | 'login') => {
      // Login is now a separate page handled by NavBar, but keeping type safely for now
      if (section !== 'login' && scrollViewRef.current) {
          scrollViewRef.current.scrollTo({ y: sectionLayouts[section], animated: true });
      }
  };

  const onLayout = (event: any, section: 'home' | 'about' | 'contact') => {
      const layout = event.nativeEvent.layout;
      setSectionLayouts(prev => ({ ...prev, [section]: layout.y }));
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
        <SafeAreaView style={{backgroundColor: 'white'}}>
             <NavBar onScrollToSection={scrollToSection} />
        </SafeAreaView>

        <Modal visible={showSearch} animationType="slide" presentationStyle="pageSheet">
            <SafeAreaView style={{flex: 1}}>
                <SchoolSearch 
                    onSelectSchool={handleSchoolSelect} 
                    onCancel={() => setShowSearch(false)} 
                />
            </SafeAreaView>
        </Modal>

      <ScrollView 
        ref={scrollViewRef}
        contentContainerStyle={styles.scrollContent}
        stickyHeaderIndices={[0]} 
      >
        {/* Home / Hero Section */}
        <View 
            style={styles.section} 
            onLayout={(event) => onLayout(event, 'home')}
        >
            <View style={styles.heroSection}>
                <View style={styles.logoPlaceholder}>
                    <Text style={styles.logoText}>KA</Text>
                </View>
                <Text style={styles.schoolName}>Knowledge Academy</Text>
                <Text style={styles.tagline}>Excellence in Education Management</Text>
                
                <Button 
                    mode="outlined" 
                    onPress={() => setShowSearch(true)} 
                    icon="magnify"
                    style={styles.findSchoolBtn}
                >
                    Find Your School Portal
                </Button>
            </View>
        </View>

        {/* About Us Section */}
        <View 
            style={[styles.section, styles.infoSection]} 
            onLayout={(event) => onLayout(event, 'about')}
        >
            <Text style={styles.sectionTitle}>About Us</Text>
            <Text style={styles.sectionText}>
                Knowledge Academy is a premier SaaS solution for modern educational institutions. 
                We provide a comprehensive platform to manage students, teachers, and administrative tasks seamlessly.
                Our mission is to empower schools with technology that simplifies management and enhances learning.
            </Text>
             <View style={styles.featureRow}>
                <Surface style={styles.featureCard} elevation={1}>
                    <IconButton icon="school" size={30} iconColor="#3b82f6" />
                    <Text style={styles.featureTitle}>School Management</Text>
                    <Text style={styles.featureDesc}>Complete control over school operations.</Text>
                </Surface>
                <Surface style={styles.featureCard} elevation={1}>
                    <IconButton icon="account-group" size={30} iconColor="#10b981" />
                    <Text style={styles.featureTitle}>Student Success</Text>
                    <Text style={styles.featureDesc}>Tools to track and improve student performance.</Text>
                </Surface>
            </View>
        </View>

        {/* Contact Us Section */}
        <View 
            style={[styles.section, styles.infoSection, { backgroundColor: '#e2e8f0' }]} 
            onLayout={(event) => onLayout(event, 'contact')}
        >
            <Text style={styles.sectionTitle}>Contact Us</Text>
            <Text style={styles.sectionText}>
                Have questions or need support? Reach out to our team.
            </Text>
            <View style={styles.contactContainer}>
                 <View style={styles.contactItem}>
                    <IconButton icon="email" />
                    <Text>support@knowledgeacademy.com</Text>
                 </View>
                 <View style={styles.contactItem}>
                    <IconButton icon="phone" />
                    <Text>+1 (555) 123-4567</Text>
                 </View>
                 <View style={styles.contactItem}>
                    <IconButton icon="map-marker" />
                    <Text>123 Tech Park, Innovation City</Text>
                 </View>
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
  },
  section: {
      paddingVertical: 60,
      paddingHorizontal: 20,
      alignItems: 'center',
      width: '100%',
  },
  heroSection: {
    alignItems: 'center',
    marginBottom: 20,
    marginTop: 40,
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
  findSchoolBtn: {
      marginTop: 20,
      borderColor: '#3b82f6',
      borderWidth: 1.5,
  },
  infoSection: {
      backgroundColor: 'white',
  },
  sectionTitle: {
      fontSize: 28,
      fontWeight: 'bold',
      color: '#1e293b',
      marginBottom: 20,
      textAlign: 'center',
  },
  sectionText: {
      fontSize: 16,
      color: '#475569',
      textAlign: 'center',
      maxWidth: 800,
      lineHeight: 24,
      marginBottom: 40,
  },
  featureRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: 20,
  },
  featureCard: {
      padding: 20,
      borderRadius: 16,
      backgroundColor: '#f8fafc',
      alignItems: 'center',
      width: 250,
  },
  featureTitle: {
      fontWeight: 'bold',
      marginTop: 10,
      marginBottom: 5,
  },
  featureDesc: {
      textAlign: 'center',
      color: '#64748b',
      fontSize: 12,
  },
  contactContainer: {
      alignItems: 'flex-start',
      width: '100%',
      maxWidth: 400,
  },
  contactItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 10,
  },
  footer: {
    paddingVertical: 30,
    alignItems: 'center',
    backgroundColor: '#0f172a',
  },
  copyright: {
    color: '#94a3b8',
    fontSize: 12,
  },
});
