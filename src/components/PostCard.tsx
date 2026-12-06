import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { themeFonts, useTheme } from '../theme/theme';
import type { FeedPost } from '../services/posts';

interface PostCardProps {
    post: FeedPost;
}

export const PostCard = ({ post }: PostCardProps) => {
    const { colors } = useTheme();

    return (
        <View style={[styles.card, { backgroundColor: colors.card }]}>
            {/* User details */}
            <View style={styles.header}>
                {post.user.avatarUrl ? <Image
                    source={{ uri: post.user.avatarUrl }}
                    style={[styles.avatar, { backgroundColor: colors.surfaceContainerHighest }]}
                    cachePolicy="memory-disk"
                    contentFit="cover"
                    transition={200}
                /> : (
                    <View style={[styles.avatar, { backgroundColor: colors.surfaceContainerHighest }]}>
                        <Text style={{ color: colors.textPrimary, fontFamily: themeFonts.semiBold }}>
                            {post.user.name.split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase()}
                        </Text>
                    </View>
                )}

                <View style={styles.userInfo}>
                    <Text style={[styles.name, { color: colors.textPrimary }]}>{post.user.name}</Text>

                    <Text style={[styles.timestamp, { color: colors.onSurfaceVariant }]}>
                        {new Date(post.createdAt).toLocaleDateString()}
                    </Text>
                </View>
            </View>

            {/* Post image */}
            <Image
                source={{ uri: post.imageUrl }}
                style={[styles.postImage, { backgroundColor: colors.surfaceLow }]}
                cachePolicy="disk"
                contentFit="cover"
                transition={200}
            />

            {/* Caption */}
            <View style={styles.captionContainer}>
                <Text style={[styles.caption, { color: colors.textSecondary }]}>{post.caption}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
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
        alignItems: 'center',
        justifyContent: 'center',
        width: 44,
        height: 44,
        borderRadius: 22,
    },
    userInfo: {
        flex: 1,
    },
    name: {
        fontSize: 15,
        fontFamily: themeFonts.semiBold,
    },
    timestamp: {
        fontSize: 12,
        fontFamily: themeFonts.regular,
        marginTop: 3,
    },
    postImage: {
        width: '100%',
        aspectRatio: 1,
    },
    captionContainer: {
        padding: 12,
    },
    caption: {
        fontSize: 14,
        fontFamily: themeFonts.regular,
        lineHeight: 21,
    },
});
