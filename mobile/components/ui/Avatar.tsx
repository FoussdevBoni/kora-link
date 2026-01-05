import React from 'react'
import {
  View,
  Text,
  Image,
  ImageSourcePropType,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ImageStyle,
} from 'react-native'

interface AvatarProps {
  size?: number
  source?: ImageSourcePropType
  nom?: string
  style?: ViewStyle
  textStyle?: TextStyle
  imageStyle?: ImageStyle
  backgroundColor?: string
  textColor?: string
}

const Avatar: React.FC<AvatarProps> = ({
  size = 48,
  source,
  nom = '',
  style,
  textStyle,
  imageStyle,
  backgroundColor = '#e5e7eb',
  textColor = '#111827',
}) => {
  const initials = nom?.charAt(0)?.toUpperCase() || '?'

  return (
    <View
      style={[
        styles.container,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: source ? 'transparent' : backgroundColor,
        },
        style,
      ]}
    >
      {source ? (
        <Image
          source={source}
          style={[
            {
              width: size,
              height: size,
              borderRadius: size / 2,
            },
            imageStyle,
          ]}
          resizeMode="cover"
        />
      ) : (
        <Text
          style={[
            styles.initials,
            { color: textColor, fontSize: size / 2 },
            textStyle,
          ]}
        >
          {initials}
        </Text>
      )}
    </View>
  )
}

export default Avatar

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  initials: {
    fontWeight: '700',
  },
})
