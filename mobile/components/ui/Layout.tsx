import { View, SafeAreaView } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Provider } from "react-native-paper";
import { ReactNode } from "react";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../../utils/colors";
import React from "react";
import GlobalBottomNav from "../sections/bottom/GlobalBottomNav";





interface Props {
  children: ReactNode
}

export default function MarketLayout({children}: Props) {
 
    const insets = useSafeAreaInsets(); // Récupérer la hauteur de la StatusBar

  return (
      <SafeAreaView  style={{ paddingTop: insets.top , flex: 1 }}>

       {children}
   
      <GlobalBottomNav color={colors.primary} />
    </SafeAreaView>
  );
}