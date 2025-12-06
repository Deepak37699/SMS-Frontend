import React from 'react';
import { View, StyleSheet, TouchableOpacity, useWindowDimensions, Platform } from 'react-native';
import { Text, Button, useTheme, IconButton, Menu, Divider } from 'react-native-paper';
import { useRouter } from 'expo-router';

interface NavBarProps {
    onScrollToSection: (section: 'home' | 'about' | 'contact' | 'login') => void;
}

export default function NavBar({ onScrollToSection }: NavBarProps) {
    const { width } = useWindowDimensions();
    const isMobile = width < 768;
    const [visible, setVisible] = React.useState(false);
    const theme = useTheme();

    const openMenu = () => setVisible(true);
    const closeMenu = () => setVisible(false);

    const router = useRouter();

    const handlePress = (section: 'home' | 'about' | 'contact' | 'login') => {
        if (section === 'login') {
            router.push('/login');
        } else {
            onScrollToSection(section);
        }
        closeMenu();
    };

    if (isMobile) {
        return (
            <View style={styles.mobileContainer}>
                <Text variant="titleMedium" style={styles.logo}>KA</Text>
                <Menu
                    visible={visible}
                    onDismiss={closeMenu}
                    anchor={<IconButton icon="menu" onPress={openMenu} />}
                    contentStyle={styles.menuContent}
                >
                    <Menu.Item onPress={() => handlePress('home')} title="Home" />
                    <Divider />
                    <Menu.Item onPress={() => handlePress('about')} title="About Us" />
                    <Divider />
                    <Menu.Item onPress={() => handlePress('contact')} title="Contact Us" />
                    <Divider />
                    <Menu.Item onPress={() => handlePress('login')} title="Login" titleStyle={{ color: theme.colors.primary, fontWeight: 'bold' }} />
                </Menu>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.logoContainer}>
                <Text variant="headlineSmall" style={styles.logo}>KA</Text>
            </View>
            <View style={styles.linksContainer}>
                <Button mode="text" onPress={() => handlePress('home')} style={styles.link}>Home</Button>
                <Button mode="text" onPress={() => handlePress('about')} style={styles.link}>About Us</Button>
                <Button mode="text" onPress={() => handlePress('contact')} style={styles.link}>Contact Us</Button>
                <Button 
                    mode="contained" 
                    onPress={() => handlePress('login')} 
                    style={styles.loginBtn}
                >
                    Login
                </Button>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 40,
        paddingVertical: 15,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#e2e8f0',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        zIndex: 10,
    },
    mobileContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 15,
        paddingVertical: 10,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#e2e8f0',
        elevation: 2,
        zIndex: 10,
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logo: {
        fontWeight: '900',
        color: '#3b82f6',
        letterSpacing: 1,
    },
    linksContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    link: {
        marginHorizontal: 5,
        color: '#475569',
    },
    loginBtn: {
        marginLeft: 15,
        borderRadius: 8,
    },
    menuContent: {
        backgroundColor: 'white',
        borderRadius: 12,
        marginTop: 40, 
    },
});
