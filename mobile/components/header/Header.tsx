import React, { ReactNode, useEffect, useState } from 'react';
import { Appbar, Avatar, Badge } from 'react-native-paper';
import { StyleSheet, View, Text, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import * as Location from 'expo-location'; // Importer expo-location
import { MaterialIcons } from '@expo/vector-icons'; // Pour l'icône de localisation
import { NavigationProp } from '../../utils/navigation';
import CustomModal from '../CustomModal';
import { useAuth } from '../../hooks/useAuth';
import ProfileScreen from '../../screens/user/mains/Profile';

const Header = ({  color }) => {
  const navigation = useNavigation<NavigationProp>();
  const [notifications, setNotifications] = useState([]);
  const [city, setCity] = useState(null); // État pour la ville
  const [errorMsg, setErrorMsg] = useState(null);
  const [isModalVisible,setModalVisible] = useState(false)

  const _handleNotificationIconPress = () => {
    setModalVisible(true)
  };
const [render , setRender] = useState<ReactNode>()
const [title , setTitle] = useState('')
 const {user} = useAuth()

  // Obtenir la localisation de l'utilisateur et la ville
  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErrorMsg('Permission to access location was denied');
        return;
      }

      let loc = await Location.getCurrentPositionAsync({});

      let reverseGeocode = await Location.reverseGeocodeAsync({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });

      if (reverseGeocode.length > 0) {
        setCity(reverseGeocode[0].city ? reverseGeocode[0].city  :  reverseGeocode[0].subregion ); 
      }
    })();
  }, []);

  let locationText = 'Ma position...';
  if (errorMsg) {
    locationText = errorMsg;
  } else if (city) {
    locationText = city; 
  }


  const handleOpenScreen = (render: ReactNode , title: string)=>{
   setRender(render)
   setTitle(title)
   setModalVisible(true)
  }



 

  return (
    <Appbar.Header style={[styles.header , {backgroundColor: color}]}>
      <StatusBar style="light" backgroundColor={color} />

      {/* Avatar à gauche */}
      <Appbar.Action
        icon="account-circle" size={30} onPress={()=>{
          handleOpenScreen(<ProfileScreen user={user}/> , 'Mon profile')
        }} color="white"
       
      />

      {/* Localisation avec icône au centre */}
      <View style={styles.locationContainer}>
        <MaterialIcons name="location-on" size={24} color="white" /> 
        <Text style={styles.locationText}>{locationText}</Text>
      </View>

      {/* Icône de notification à droite avec badge */}
      <View style={styles.notificationContainer}>
        <Appbar.Action icon="bell" onPress={()=>{
          handleOpenScreen(null , 'Mes notifications')
        }} color="white" />
        {notifications.length > 0 && (
          <Badge style={styles.badge}>{notifications.length}</Badge>
        )}
      </View>

      {
        <CustomModal
        isModalVisible={isModalVisible}
        setModalVisible={setModalVisible}
         title={title}
        >
           {render}
        </CustomModal>
      }
    </Appbar.Header>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  locationContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatar: {
    width: "100%",
    height: "100%",
    resizeMode: 'cover',
    borderRadius: 25
  } ,
  locationText: {
    color: 'white',
    fontSize: 16,
    marginLeft: 5, 
    fontFamily: 'montserrat-bold',

  },
  notificationContainer: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -10,
    backgroundColor: 'red',
    color: 'white',
  },
});

export default Header;
