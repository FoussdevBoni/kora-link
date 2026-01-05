import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import SelectService from '../../components/lists/SelectService'
import { useNavigation, useRoute } from '@react-navigation/native'
import { Prestataire, Service } from '../../utils/database'
import { NavigationProp } from '../../utils/navigation'
import ErrorScreen from '../../components/ui/Error'
import ScreenContainer from '../../components/ui/ScreenContainer'

export default function SelectServiceScreen() {
 const params: any = useRoute().params
 const structure : Prestataire = params?.structure

 const navigation = useNavigation<NavigationProp>()

 const onBack = ()=>{
    navigation.goBack()
 }

 const onServiceSelect = (service: Service)=>{
    navigation.navigate('service-details' , {service})
 }

 if (!structure) {
  console.log(structure) 
  return <ErrorScreen />  
 }

  return (
    <ScreenContainer>
      <SelectService 
       structure={structure}
       onBack={onBack}
       onServiceSelect={onServiceSelect}
      />
    </ScreenContainer>
  )
}

