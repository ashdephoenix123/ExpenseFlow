import React from 'react';
import { View } from 'react-native';
import { useTheme } from '../theme/theme';

export const CreatePostScreen = () => {
  const { colors } = useTheme();
  return <View style={{ flex: 1, backgroundColor: colors.background }} />;
};
