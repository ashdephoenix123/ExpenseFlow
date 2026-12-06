import React, { useEffect, useRef, useState } from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { usePreventRemove } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PostCard } from '../components/PostCard';
import type { RootStackParamList } from '../navigation/AppNavigator';
import { authorName, newPostId, pickPostPhoto, publishPost, savedAvatarUrl } from '../services/posts';
import { useAuthStore } from '../store/authStore';
import { useTheme } from '../theme/theme';

export function CreatePostScreen({ route, navigation }: NativeStackScreenProps<RootStackParamList, 'CreatePost'>) {
  const { colors, fonts } = useTheme();
  const insets = useSafeAreaInsets();
  const user = useAuthStore(state => state.user);
  const [imageUri, setImageUri] = useState(route.params.imageUri);
  const [captionStep, setCaptionStep] = useState(false);
  const [caption, setCaption] = useState('');
  const [avatar, setAvatar] = useState<string>();
  const [postId] = useState(newPostId);
  const [createdAt] = useState(() => new Date().toISOString());
  const [busy, setBusy] = useState(false);
  const [published, setPublished] = useState(false);
  const publishing = useRef(false);
  usePreventRemove(busy, () => {});

  useEffect(() => {
    let active = true;
    if (user) savedAvatarUrl(user.id).then(url => { if (active) setAvatar(url); }).catch(() => {});
    return () => { active = false; };
  }, [user?.id]);

  useEffect(() => {
    if (published && !busy) navigation.popTo('MainTabs', { screen: 'Explore' });
  }, [published, busy, navigation]);

  async function changeImage() {
    try {
      const uri = await pickPostPhoto();
      if (uri) setImageUri(uri);
    } catch {
      Alert.alert('Could not open image', 'Please try again.');
    }
  }

  async function publish() {
    if (!user || !caption.trim() || publishing.current) return;
    publishing.current = true;
    setBusy(true);
    try {
      await publishPost(user, postId, imageUri, caption);
      setPublished(true);
    } catch (error) {
      publishing.current = false;
      Alert.alert('Could not publish', error instanceof Error ? error.message : 'Your draft is ready to retry.');
    } finally {
      setBusy(false);
    }
  }

  if (!user) return null;
  return (
    <KeyboardAwareScrollView style={{ backgroundColor: colors.background }}
      contentContainerStyle={[styles.content, { paddingBottom: 16 + insets.bottom }]}
      enableOnAndroid keyboardShouldPersistTaps="handled">
      {captionStep ? (
        <PostCard post={{ id: postId, createdAt, imageUrl: imageUri, caption,
          user: { name: authorName(user), avatarUrl: avatar } }} />
      ) : (
        <Image source={{ uri: imageUri }} accessibilityLabel="Selected post image" style={styles.image} />
      )}
      <Pressable accessibilityRole="button" disabled={busy} onPress={changeImage} style={styles.secondary}>
        <Text style={{ color: colors.primary, fontFamily: fonts.medium }}>Change image</Text>
      </Pressable>
      {captionStep && <View>
        <Text style={{ color: colors.textPrimary, fontFamily: fonts.medium }}>Caption</Text>
        <TextInput multiline editable={!busy} accessibilityLabel="Caption" value={caption} onChangeText={setCaption}
          placeholder="Write a caption…" placeholderTextColor={colors.textMuted}
          style={[styles.input, { color: colors.textPrimary, borderColor: colors.border, fontFamily: fonts.regular }]} />
      </View>}
      {(!captionStep || Boolean(caption.trim())) && (
        <Pressable accessibilityRole="button" disabled={busy || published}
          onPress={captionStep ? publish : () => setCaptionStep(true)}
          style={[styles.action, { backgroundColor: colors.primary }]}>
          <Text style={{ color: colors.onPrimary, fontFamily: fonts.bold }}>
            {captionStep ? (busy ? 'Publishing…' : 'Publish') : 'Next'}
          </Text>
        </Pressable>
      )}
    </KeyboardAwareScrollView>
  );
}
const styles = StyleSheet.create({
  content: { padding: 12 },
  image: { width: '100%', aspectRatio: 1, borderRadius: 12 },
  secondary: { alignSelf: 'center', padding: 14 },
  input: { minHeight: 88, marginTop: 8, padding: 12, borderWidth: 1, borderRadius: 12, textAlignVertical: 'top' },
  action: { marginTop: 12, borderRadius: 12, padding: 14, alignItems: 'center' },
});
