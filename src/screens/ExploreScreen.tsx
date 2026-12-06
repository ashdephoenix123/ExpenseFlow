import React, { useCallback, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PostCard } from '../components/PostCard';
import { loadPosts, PAGE_SIZE, type FeedPost } from '../services/posts';
import { useTheme } from '../theme/theme';

const renderPost = ({ item }: { item: FeedPost }) => <PostCard post={item} />;
const postKey = (post: FeedPost) => post.id;

export default function ExploreScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(false);
  const generation = useRef(0);
  const paging = useRef(false);
  const last = useRef<FeedPost | undefined>(undefined);
  const hasMore = useRef(false);

  const fetchPage = useCallback(async (refresh: boolean) => {
    if (!refresh && (paging.current || !hasMore.current)) return;
    const request = ++generation.current;
    paging.current = true;
    setError(false);
    setRefreshing(refresh);
    setLoadingMore(!refresh);
    try {
      const page = await loadPosts(refresh ? undefined : last.current);
      if (request !== generation.current) return;
      hasMore.current = page.length === PAGE_SIZE;
      last.current = page[page.length - 1];
      setPosts(current => refresh ? page : [...current, ...page]);
    } catch {
      if (request === generation.current) setError(true);
    } finally {
      if (request === generation.current) {
        paging.current = false;
        setRefreshing(false);
        setLoadingMore(false);
      }
    }
  }, []);

  useFocusEffect(useCallback(() => {
    void fetchPage(true);
    return () => { generation.current++; };
  }, [fetchPage]));

  return (
    <View style={[styles.screen, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <FlatList data={posts} renderItem={renderPost} keyExtractor={postKey}
        refreshing={refreshing} onRefresh={() => fetchPage(true)}
        onEndReached={() => { if (!error) void fetchPage(false); }} onEndReachedThreshold={0.35}
        initialNumToRender={4} maxToRenderPerBatch={3} windowSize={5}
        showsVerticalScrollIndicator={false} contentContainerStyle={styles.feed}
        ListEmptyComponent={!refreshing && !error ? <Text style={[styles.message, { color: colors.textSecondary }]}>
          No posts yet. Share one from Settings.
        </Text> : null}
        ListFooterComponent={error ? (
          <Pressable accessibilityRole="button" onPress={() => fetchPage(true)}>
            <Text style={[styles.message, { color: colors.primary }]}>Could not load posts. Tap to retry.</Text>
          </Pressable>
        ) : loadingMore ? <ActivityIndicator color={colors.primary} /> : null}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1 },
  feed: { padding: 12 },
  message: { textAlign: 'center', padding: 20 },
});
