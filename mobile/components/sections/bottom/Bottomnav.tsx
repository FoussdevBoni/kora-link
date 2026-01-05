import React, { FC, useCallback, useEffect } from "react";
import { StyleSheet, Text, View, TouchableOpacity, Platform } from "react-native";
import { RFValue } from "react-native-responsive-fontsize";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import * as NavigationBar from "expo-navigation-bar";

interface Props {
  tabs: BottomTabButtonProps[],
  color: string
}

export default function BottomNav({tabs, color}: Props) {
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const setupNavBar = async () => {
      try {
        await NavigationBar.setBackgroundColorAsync(color);
        await NavigationBar.setButtonStyleAsync("light");
        await NavigationBar.setVisibilityAsync("visible");
        await NavigationBar.setBehaviorAsync("overlay-swipe");
      } catch (error) {
        console.warn("Erreur navigation bar :", error);
      }
    };

    setupNavBar();
  }, [color]);

  const tabWidth = 100 / tabs.length;
  const indicatorWidth = 40;
  const indicatorOffset = (tabWidth - (indicatorWidth / tabs.length)) / 2;
  const activeIndex = tabs.findIndex(tab => tab.active);

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 10) }]}>
      {/* Floating Tab Bar */}
      <View style={[styles.tabBar, { backgroundColor: color }]}>
       
        
        {/* Tabs */}
        <View style={styles.tabsContainer}>
          {tabs.map((tab, index) => (
            <BottomTabButton 
              key={index}
              icon={tab.icon} 
              active={tab.active} 
              label={tab.label} 
              onPress={tab.onPress}
              badge={tab.badge}
              style={{ flex: 1 }}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

export interface BottomTabButtonProps {
  icon: any;
  active?: boolean;
  badge?: number;
  label: string; 
  onPress?: () => void;
  style?: any;
}

const BottomTabButton: FC<BottomTabButtonProps> = ({ 
  icon, 
  active = false, 
  badge, 
  label, 
  onPress,
  style 
}) => {
  
  const handlePress = useCallback(() => {
    onPress?.();
  }, [onPress]);

  return (
    <TouchableOpacity 
      onPress={handlePress}
      activeOpacity={0.9}
      style={[styles.tabButton, style]}
    >
      <View style={styles.iconWrapper}>
        {/* Effet de glow pour l'onglet actif (statique) */}
        {active && (
          <View style={styles.glowEffect} />
        )}
        
        {React.cloneElement(icon, { 
          color: active ? "#FFFFFF" : "rgba(255, 255, 255, 0.5)",
          strokeWidth: active ? 2.5 : 2,
          size: active ? 26 : 24
        })}
        
        {/* Badge moderne */}
        {typeof badge === 'number' && badge > 0 && (
          <View style={styles.modernBadge}>
            <View style={styles.badgeInner}>
              <Text style={styles.badgeText}>
                {badge > 99 ? '99+' : badge.toString()}
              </Text>
            </View>
          </View>
        )}
      </View>

      {/* Label */}
      <Text 
        style={[
          styles.tabLabel,
          {
            color: active ? "#FFFFFF" : "rgba(255, 255, 255, 0.5)",
          }
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  tabBar: {
    height: 60,
    borderRadius: 35,
    position: "relative",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.25,
        shadowRadius: 20,
      },
      android: {
        elevation: 15,
      },
    }),
  },
  activeIndicator: {
    position: "absolute",
    top: 10,
    height: 4,
    backgroundColor: "#FFFFFF",
    borderRadius: 2,
    opacity: 0.9,
  },
  tabsContainer: {
    flexDirection: "row",
    height: "100%",
    alignItems: "center",
    paddingHorizontal: 10,
  },
  tabButton: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
  },
  iconWrapper: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  glowEffect: {
    position: "absolute",
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    top: -6,
    left: -14,
  },
  tabLabel: {
    fontSize: RFValue(9),
    fontFamily: 'Montserrat-Medium',
    textAlign: 'center',
    maxWidth: 70,
  },
  modernBadge: {
    position: "absolute",
    right: -8,
    top: -8,
    backgroundColor: "#FF6B6B",
    borderRadius: 12,
    minWidth: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#FFFFFF",
    ...Platform.select({
      ios: {
        shadowColor: "#FF6B6B",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.4,
        shadowRadius: 4,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  badgeInner: {
    paddingHorizontal: 4,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: RFValue(9),
    fontFamily: 'Montserrat-Bold',
    textAlign: 'center',
  },
});