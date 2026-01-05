import React from 'react';
import {
  FlatList,
  RefreshControl,
  View,
  ViewStyle,
  StyleSheet,
} from 'react-native';

interface CustomScrollViewProps {
  children: React.ReactNode;
  refreshing?: boolean;
  onRefresh?: () => void;
  contentContainerStyle?: ViewStyle;
  showsVerticalScrollIndicator?: boolean;
}

export const CustomScrollView = ({
  children,
  refreshing = false,
  onRefresh,
  contentContainerStyle,
  showsVerticalScrollIndicator = false,
}: CustomScrollViewProps) => {

    const renderItem = ()=>{
        return (
            <View>{children}</View>
        )
    }
  return (
    <FlatList
      data={[1]}
      keyExtractor={() => 'static-key'}
      renderItem={renderItem}
      refreshControl={
        onRefresh ? (
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={['#f97316']}
            tintColor="#f97316"
          />
        ) : undefined
      }
      contentContainerStyle={[
        { flexGrow: 1 }, // <<--- forcer à prendre toute la hauteur pour scroll possible
        contentContainerStyle,
      ]}
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}
    />
  );
};
