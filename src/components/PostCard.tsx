import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Post } from '../mock/Posts';

interface PostCardProps {
    post: Post;
}

export const PostCard = ({ post }: PostCardProps) => {
    return (
        <View style={styles.card}>
            {/* User details */}
            <View style={styles.header}>
                <Image
                    source={{ uri: post.user.avatarUrl }}
                    style={styles.avatar}
                    cachePolicy="memory-disk"
                    contentFit="cover"
                    transition={200}
                />

                <View style={styles.userInfo}>
                    <Text style={styles.name}>{post.user.name}</Text>

                    <Text style={styles.timestamp}>
                        {new Date(post.createdAt).toLocaleDateString()}
                    </Text>
                </View>
            </View>

            {/* Post image */}
            <Image
                source={{ uri: post.imageUrl }}
                style={styles.postImage}
                cachePolicy="disk"
                contentFit="cover"
                transition={200}
            />

            {/* Caption */}
            <View style={styles.captionContainer}>
                <Text style={styles.caption}>{post.caption}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        marginBottom: 12,
        borderRadius: 12,
        overflow: 'hidden',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        gap: 10,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#E5E7EB',
    },
    userInfo: {
        flex: 1,
    },
    name: {
        fontSize: 15,
        fontWeight: '600',
        color: '#111827',
    },
    timestamp: {
        fontSize: 12,
        color: '#6B7280',
        marginTop: 3,
    },
    postImage: {
        width: '100%',
        aspectRatio: 1,
        backgroundColor: '#F3F4F6',
    },
    captionContainer: {
        padding: 12,
    },
    caption: {
        fontSize: 14,
        lineHeight: 21,
        color: '#374151',
    },
});