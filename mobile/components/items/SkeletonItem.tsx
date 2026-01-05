import React, { ReactNode, useEffect, useRef } from 'react';
import {
  View,
  Animated,
  StyleSheet,
  Dimensions,
  Easing,
} from 'react-native';

const { width: screenWidth } = Dimensions.get('window');

interface Props {
  width?: any,
  height?: any,
  borderRadius?: number,
  marginBottom?: number,
  style?: any,
  animationType?: string,
  backgroundColor?: string,
  highlightColor?: string,
  children?: ReactNode,
  testID?: any,
  animationSpeed?: number
}
const SkeletonItem = ({
  width = '100%',
  height = 20,
  borderRadius = 4,
  marginBottom = 8,
  style = {},
  animationType = 'pulse', // 'pulse', 'shimmer', 'wave'
  animationSpeed = 1000,
  backgroundColor = '#E1E9EE',
  highlightColor = '#F2F8FC',
  children,
  testID,
}: Props) => {
  const animatedValue = useRef(new Animated.Value(0)).current;
  const shimmerTranslate = useRef(new Animated.Value(-1)).current;

  useEffect(() => {
    const createAnimation = () => {
      switch (animationType) {
        case 'shimmer':
          return Animated.loop(
            Animated.sequence([
              Animated.timing(shimmerTranslate, {
                toValue: 1,
                duration: animationSpeed,
                easing: Easing.linear,
                useNativeDriver: false,
              }),
              Animated.timing(shimmerTranslate, {
                toValue: -1,
                duration: 0,
                useNativeDriver: false,
              }),
            ])
          );
        case 'wave':
          return Animated.loop(
            Animated.sequence([
              Animated.timing(animatedValue, {
                toValue: 1,
                duration: animationSpeed,
                easing: Easing.inOut(Easing.ease),
                useNativeDriver: true,
              }),
              Animated.timing(animatedValue, {
                toValue: 0,
                duration: animationSpeed,
                easing: Easing.inOut(Easing.ease),
                useNativeDriver: true,
              }),
            ])
          );
        case 'pulse':
        default:
          return Animated.loop(
            Animated.sequence([
              Animated.timing(animatedValue, {
                toValue: 1,
                duration: animationSpeed / 2,
                easing: Easing.inOut(Easing.ease),
                useNativeDriver: true,
              }),
              Animated.timing(animatedValue, {
                toValue: 0,
                duration: animationSpeed / 2,
                easing: Easing.inOut(Easing.ease),
                useNativeDriver: true,
              }),
            ])
          );
      }
    };

    const animation = createAnimation();
    animation.start();

    return () => animation.stop();
  }, [animationType, animationSpeed, animatedValue, shimmerTranslate]);

  const getAnimatedStyle = () => {
    switch (animationType) {
      case 'shimmer':
        const shimmerWidth = typeof width === 'string' ? screenWidth : width;
        return {
          transform: [
            {
              translateX: shimmerTranslate.interpolate({
                inputRange: [-1, 1],
                outputRange: [-shimmerWidth, shimmerWidth],
              }),
            },
          ],
        };
      case 'wave':
        return {
          opacity: animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: [1, 0.3],
          }),
          transform: [
            {
              scaleX: animatedValue.interpolate({
                inputRange: [0, 1],
                outputRange: [1, 0.95],
              }),
            },
          ],
        };
      case 'pulse':
      default:
        return {
          opacity: animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: [0.4, 1],
          }),
        };
    }
  };

  const containerStyle = [
    styles.container,
    {
      width,
      height,
      borderRadius,
      marginBottom,
      backgroundColor,
    },
    style,
  ];

  if (animationType === 'shimmer') {
    return (
      <View style={containerStyle} testID={testID}>
        <View style={styles.shimmerContainer}>
          <Animated.View
            style={[
              styles.shimmerOverlay,
              {
                backgroundColor: highlightColor,
              },
              getAnimatedStyle(),
            ]}
          />
        </View>
        {children}
      </View>
    );
  }

  return (
    <Animated.View
      style={[containerStyle, getAnimatedStyle()]}
      testID={testID}
    >
      {children}
    </Animated.View>
  );
};

// Composant pour créer des layouts skeleton complexes
const SkeletonLayout = ({ children, style = {} }) => {
  return <View style={[styles.layout, style]}>{children}</View>;
};

// Presets pour des cas d'usage courants
const SkeletonPresets = {
  // Skeleton pour un élément de liste avec avatar et texte
  ListItem: ({ style = {} }) => (
    <SkeletonLayout style={[styles.listItemContainer, style]}>
      <SkeletonItem
        width={50}
        height={50}
        borderRadius={25}
        style={styles.avatar}
      />
      <View style={styles.textContainer}>
        <SkeletonItem width="70%" height={16} marginBottom={8} />
        <SkeletonItem width="50%" height={14} />
      </View>
    </SkeletonLayout>
  ),

  // Skeleton pour une carte
  Card: ({ style = {} }) => (
    <SkeletonLayout style={[styles.cardContainer, style]}>
      <SkeletonItem width="100%" height={200} borderRadius={8} marginBottom={16} />
      <SkeletonItem width="80%" height={18} marginBottom={8} />
      <SkeletonItem width="60%" height={14} marginBottom={8} />
      <SkeletonItem width="40%" height={14} />
    </SkeletonLayout>
  ),

  // Skeleton pour un titre avec sous-titre
  Header: ({ style = {} }) => (
    <SkeletonLayout style={[styles.headerContainer, style]}>
      <SkeletonItem width="90%" height={24} marginBottom={8} />
      <SkeletonItem width="70%" height={16} />
    </SkeletonLayout>
  ),

  // Skeleton pour une ligne de texte
  TextLine: ({ width = '100%', style = {} }) => (
    <SkeletonItem width={width} height={16} style={style} />
  ),

  // Skeleton pour un paragraphe
  Paragraph: ({ lines = 3, style = {} }) => (
    <SkeletonLayout style={style}>
      {Array.from({ length: lines }, (_, index) => (
        <SkeletonItem
          key={index}
          width={index === lines - 1 ? '60%' : '100%'}
          height={16}
          marginBottom={index === lines - 1 ? 0 : 8}
        />
      ))}
    </SkeletonLayout>
  ),
};

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
  layout: {
    padding: 16,
  },
  shimmerContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  shimmerOverlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: '30%',
    opacity: 0.7,
  },
  listItemContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  avatar: {
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  cardContainer: {
    padding: 16,
    margin: 16,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerContainer: {
    paddingVertical: 16,
    paddingHorizontal: 16,
  },
});

export default SkeletonItem;
export { SkeletonLayout, SkeletonPresets };