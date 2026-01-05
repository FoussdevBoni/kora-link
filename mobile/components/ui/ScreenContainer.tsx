import React, { ReactNode } from 'react';
import { SafeAreaView, View, StyleSheet, StatusBar, Platform } from 'react-native';
import { colors } from '../../utils/colors';

interface Props {
  children: ReactNode;
}

export default function ScreenContainer({ children }: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      <View style={styles.content}>
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
});
