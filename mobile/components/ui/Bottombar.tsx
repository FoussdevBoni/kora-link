import React, { FC, useCallback, useState, useEffect, ReactNode } from "react";
import { StyleSheet, Text, View, TouchableOpacity, Animated, Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";







interface Props {
  children: ReactNode,
  color: string
}

export default function BottomBar({children , color}:Props) {
  const insets = useSafeAreaInsets();



  return (
    <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 12),
      backgroundColor: color


    }] }>
     
     {children}


    
    </View>
  );
}



const styles = StyleSheet.create({
  // Bottom bar avec un design plus moderne
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingTop: 12,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 10,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
      },
      android: {
        elevation: 10,
      },
    }),
  }
});