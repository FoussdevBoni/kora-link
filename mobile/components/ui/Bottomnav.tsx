import React, { FC, useCallback, useState, useEffect } from "react";
import { StyleSheet, Text, View, TouchableOpacity, Animated, Platform } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as NavigationBar from "expo-navigation-bar";






interface Props {
  tabs: BottomTabButtonProps[],
  color: string
}

export default function BottomNav({tabs , color}:Props) {
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const setupNavBar = async () => {
      try {
        // Couleur de fond de la barre (ex: #121212 ou ton thème principal)
        await NavigationBar.setBackgroundColorAsync(color);

        // Choix des icônes claires ou foncées (true = light icons)
        await NavigationBar.setButtonStyleAsync("light");

        // Si tu veux forcer le comportement (ex : visible ou auto-hide)
        await NavigationBar.setVisibilityAsync("visible");

        // (Optionnel) Empêche le clavier de modifier la barre
        await NavigationBar.setBehaviorAsync("overlay-swipe");
      } catch (error) {
        console.warn("Erreur navigation bar :", error);
      }
    };

    setupNavBar();
  }, []);



  return (
    <View style={[styles.bottomBar, { paddingBottom: Math.max(insets.bottom, 12),
      backgroundColor: color


    }] }>
      {
        tabs.map((tab , index)=>(
          <BottomTabButton 
           key={index}
          icon={tab.icon} 
          active={tab.active} 
          label={tab.label} 
          onPress={tab.onPress}
          badge={tab.badge}
        />
        ))
      }
    


    
    </View>
  );
}

export interface BottomTabButtonProps {
  icon: any;
  active?: boolean;
  badge?: number;
  label: string; 
  onPress?: () => void;
}

// Composant amélioré pour les boutons de la barre inférieure
const BottomTabButton: FC<BottomTabButtonProps> = ({ 
  icon, 
  active = false, 
  badge, 
  label, 
  onPress 
}) => {
  // Animation pour l'effet de pression
  const [pressAnim] = useState(new Animated.Value(1));
  
  const handlePressIn = () => {
    Animated.spring(pressAnim, {
      toValue: 0.9,
      useNativeDriver: true,
    }).start();
  };
  
  const handlePressOut = () => {
    Animated.spring(pressAnim, {
      toValue: 1,
      friction: 4,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  return (
    <TouchableOpacity 
      onPress={onPress} 
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.7}
      style={styles.tabButtonContainer}
    >
      <Animated.View 
        style={[
          active ? styles.tabButtonActive : styles.tabButton,
          { transform: [{ scale: pressAnim }] }
        ]}
      >
        {React.cloneElement(icon, { 
          color: active ? "#FFFFFF" : "rgba(255, 255, 255, 0.6)",
          strokeWidth: active ? 2.5 : 2
        })}
        
        {typeof badge === 'number' && badge > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
               {badge > 99 ? '99+' : `${badge}`}
          </Text>
          </View>
        )}
      </Animated.View>

      <Text 
        style={[
          styles.tabLabel, 
          active && styles.tabLabelActive
        ]}
      >
        {label}
      </Text>
      
    </TouchableOpacity>
  );
};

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
  },
  tabButtonContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
  },
  tabButton: {
    alignItems: "center",
    justifyContent: "center",
    width: 50,
    height: 50,
    borderRadius: 15,
  },
  tabButtonActive: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    width: 50,
    height: 50,
    borderRadius: 15,
  },
  tabLabel: {
    fontSize: RFValue(10),
    marginTop: 4,
    color: "rgba(255, 255, 255, 0.6)",
    fontFamily: 'Montserrat-Medium',
    textAlign: 'center',
  },
  tabLabelActive: {
    color: "#FFFFFF",
    fontFamily: 'Montserrat-SemiBold',
  },
  badge: {
    position: "absolute",
    right: 6,
    top: 4,
    backgroundColor: "#F9690E",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: RFValue(8),
    fontFamily: 'Montserrat-Bold',
    textAlign: 'center',
  },
});