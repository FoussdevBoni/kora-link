import { View, SafeAreaView } from "react-native";
import { StatusBar } from "expo-status-bar";
import { ReactNode, useState } from "react";

import { Ionicons, MaterialIcons, FontAwesome } from '@expo/vector-icons';
import BottomNav, { BottomTabButtonProps } from "./Bottomnav";
;
import CustomModal from "../../ui/CustomModal";
import React from "react";

import { useNavigation } from "@react-navigation/native";
import { NavigationProp } from "../../../utils/navigation";

interface Props {
    color: string,
}

export default function GlobalBottomNav({ color }: Props) {

  const [open, setOpen] = useState(false);
  const [screen, setScreen] = useState<ReactNode>();
  const [title, setTitle] = useState("");
  const navigation = useNavigation<NavigationProp>()

 

 
  
  const userTabs: BottomTabButtonProps[] = [
    {
      icon: <MaterialIcons name="home" size={30} />,
      label: 'Accueil',
      active: true,
      onPress: () => console.log('User home pressed'),
    },
  
    {
      icon: <FontAwesome name="ticket" size={28} />,
      label: 'Mes tickets',
      onPress: () => {
        navigation.navigate("tickets")
      },
    },
  
    {
      icon: <MaterialIcons name="account-circle" size={28} />,
      label: 'Mon profile',
      onPress: () => {
        navigation.navigate("profile")
      },
    },
  ];
  
  return (
    <>
      <BottomNav
        tabs={userTabs}
        color={color}
      />
      
      {open && (
        <CustomModal
          title={title}
          setModalVisible={setOpen}
          isModalVisible={open}
          color={color}
        >
          {screen}
        </CustomModal>
      )}
    </>
  );
}