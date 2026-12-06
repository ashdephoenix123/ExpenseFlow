import Icon from '@expo/vector-icons/MaterialCommunityIcons';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PostCard } from '../components/PostCard';
import { mockPosts, type Post } from '../mock/Posts';
import { useTheme } from '../theme/theme';

const renderPost = ({ item }: { item: Post }) => <PostCard post={item} />;
const postKey = (post: Post) => post.id;

const ExploreScreen = () => {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const { colors } = useTheme();
    const insets = useSafeAreaInsets();
    return (
        <View style={[styles.screen, { backgroundColor: colors.background }]}>
            <FlatList
                data={mockPosts}
                renderItem={renderPost}
                keyExtractor={postKey}
                initialNumToRender={4}
                maxToRenderPerBatch={3}
                windowSize={5}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.feed}
            />
            <Pressable
                accessibilityRole="button"
                accessibilityLabel="Create post"
                onPress={() => navigation.navigate('CreatePost')}
                style={[styles.addButton, { backgroundColor: colors.primary, right: 16 + insets.right }]}
            >
                <Icon name="plus" size={28} color={colors.onPrimary} />
            </Pressable>
        </View>
    );
};

const styles = StyleSheet.create({
    screen: { flex: 1 },
    feed: { padding: 12, paddingBottom: 88 },
    addButton: {
        position: 'absolute',
        bottom: 16,
        width: 56,
        height: 56,
        borderRadius: 28,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 4,
    },
});

export default ExploreScreen;
