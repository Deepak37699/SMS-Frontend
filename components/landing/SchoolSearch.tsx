import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { TextInput, Text, Surface, Avatar, IconButton, useTheme } from 'react-native-paper';
import { searchSchools, School } from '../../services/school';

interface SchoolSearchProps {
    onSelectSchool: (school: School) => void;
    onCancel: () => void;
}

export default function SchoolSearch({ onSelectSchool, onCancel }: SchoolSearchProps) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<School[]>([]);
    const [loading, setLoading] = useState(false);
    const theme = useTheme();

    useEffect(() => {
        const delayDebounce = setTimeout(async () => {
            if (query.length > 1) {
                setLoading(true);
                try {
                    const schools = await searchSchools(query);
                    setResults(schools);
                } catch (error) {
                    console.error("Failed to search schools", error);
                } finally {
                    setLoading(false);
                }
            } else {
                setResults([]);
            }
        }, 500);

        return () => clearTimeout(delayDebounce);
    }, [query]);

    const renderItem = ({ item }: { item: School }) => (
        <TouchableOpacity onPress={() => onSelectSchool(item)}>
            <Surface style={styles.resultItem} elevation={1}>
                {item.logo ? (
                     <Avatar.Image size={40} source={{ uri: item.logo }} style={styles.logo} />
                ) : (
                    <Avatar.Text size={40} label={item.name.substring(0, 2).toUpperCase()} style={styles.logo} />
                )}
                <View style={styles.textContainer}>
                    <Text style={styles.schoolName}>{item.name}</Text>
                    {item.address && <Text style={styles.schoolAddress}>{item.address}</Text>}
                </View>
                <IconButton icon="chevron-right" size={20} />
            </Surface>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text variant="headlineSmall" style={styles.title}>Find Your School</Text>
                <IconButton icon="close" onPress={onCancel} />
            </View>
            
            <TextInput
                placeholder="Search by school name..."
                value={query}
                onChangeText={setQuery}
                mode="outlined"
                left={<TextInput.Icon icon="magnify" />}
                style={styles.searchInput}
                autoFocus
            />

            {loading ? (
                <ActivityIndicator style={styles.loader} animating={true} color={theme.colors.primary} />
            ) : (
                <FlatList
                    data={results}
                    renderItem={renderItem}
                    keyExtractor={item => item.id}
                    ListEmptyComponent={
                        query.length > 1 ? (
                            <Text style={styles.emptyText}>No schools found.</Text>
                        ) : (
                            <Text style={styles.emptyText}>Enter your school name to search.</Text>
                        )
                    }
                    contentContainerStyle={styles.listContent}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: 'white',
        borderRadius: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontWeight: 'bold',
    },
    searchInput: {
        marginBottom: 20,
        backgroundColor: 'white',
    },
    loader: {
        marginTop: 40,
    },
    listContent: {
        paddingBottom: 20,
    },
    resultItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        marginBottom: 10,
        borderRadius: 12,
        backgroundColor: 'white',
    },
    logo: {
        marginRight: 15,
        backgroundColor: '#e2e8f0',
    },
    textContainer: {
        flex: 1,
    },
    schoolName: {
        fontWeight: '600',
        fontSize: 16,
        color: '#1e293b',
    },
    schoolAddress: {
        fontSize: 12,
        color: '#64748b',
    },
    emptyText: {
        textAlign: 'center',
        color: '#94a3b8',
        marginTop: 40,
    },
});
