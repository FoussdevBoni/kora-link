import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { ReactNode } from 'react'
import { Ionicons } from '@expo/vector-icons'
import { useNavigation } from '@react-navigation/native'
import { colors } from '../../utils/colors'


interface Props {
 goBack?: ()=>void,
 title: string,
 rightComponent?: ReactNode
}

export default function GoBackHeader({title , goBack , rightComponent}: Props) {
    const navigation = useNavigation()
    const handleBack = ()=>{
        if (goBack) {
         goBack()
        }
        navigation.goBack()
    }
  return (
       <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
            {title}
        </Text>
         {rightComponent && rightComponent}
        <View style={styles.placeholder} />
      </View>
  )
}

const styles = StyleSheet.create({
 
   header: {
     flexDirection: 'row',
     alignItems: 'center',
     justifyContent: 'space-between',
     paddingHorizontal: 20,
     paddingTop: 15,
     paddingBottom: 15,
     backgroundColor: colors.primary,
   },
   backButton: {
     width: 44,
     height: 44,
     borderRadius: 22,
     backgroundColor: '#f1f5f9',
     justifyContent: 'center',
     alignItems: 'center',
   },
   headerTitle: {
     fontSize: 20,
     fontWeight: '700',
     color: '#ffffff',
   },
   placeholder: {
     width: 44,
   },
})