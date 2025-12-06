
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Stack } from 'expo-router';
import ClassManager from '../../components/academics/ClassManager';

export default function AcademicsPage() {
    return (
        <View style={styles.container}>
            <Stack.Screen options={{ title: 'Academic Management' }} />
            <ClassManager />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
});
