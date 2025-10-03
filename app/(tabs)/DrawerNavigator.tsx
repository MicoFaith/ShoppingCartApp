import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItem,
} from "@react-navigation/drawer";
import HomePage from "./index";
import ShopPage from "./products";
import SubmittedCartPage from "./submitted";
import { Colors, Spacing, BorderRadius, Shadows } from "../../constants/theme";

const Drawer = createDrawerNavigator();

function CustomDrawerContent(props: any) {
  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={styles.drawerContent}
    >
      <View style={styles.drawerHeader}>
        <Text style={styles.drawerTitle}>ShopEase</Text>
        <Text style={styles.drawerSubtitle}>Your Shopping Companion</Text>
      </View>
      <View style={styles.drawerItems}>
        <DrawerItem
          label="Home"
          onPress={() => props.navigation.navigate("Home")}
          labelStyle={styles.drawerItemLabel}
          style={styles.drawerItem}
        />
        <DrawerItem
          label="Shop"
          onPress={() => props.navigation.navigate("Shop")}
          labelStyle={styles.drawerItemLabel}
          style={styles.drawerItem}
        />
        <DrawerItem
          label="Submitted Cart"
          onPress={() => props.navigation.navigate("SubmittedCart")}
          labelStyle={styles.drawerItemLabel}
          style={styles.drawerItem}
        />
      </View>
    </DrawerContentScrollView>
  );
}

export default function DrawerNavigator() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500); // simulate loading
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.light.primary} />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: Colors.light.primary,
        },
        headerTintColor: Colors.light.textInverse,
        headerTitleStyle: {
          fontWeight: "700",
          fontSize: 18,
        },
        drawerStyle: {
          backgroundColor: Colors.light.backgroundSecondary,
        },
      }}
    >
      <Drawer.Screen name="Home" component={HomePage} />
      <Drawer.Screen name="Shop" component={ShopPage} />
      <Drawer.Screen name="SubmittedCart" component={SubmittedCartPage} />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.light.background,
  },
  loadingText: {
    marginTop: Spacing.sm,
    fontSize: 16,
    color: Colors.light.primary,
    fontWeight: "600",
  },
  drawerContent: {
    flex: 1,
    paddingTop: Spacing.xxl,
  },
  drawerHeader: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
    marginBottom: Spacing.lg,
  },
  drawerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: Colors.light.primary,
    marginBottom: Spacing.xs,
  },
  drawerSubtitle: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    fontWeight: "500",
  },
  drawerItems: {
    flex: 1,
  },
  drawerItem: {
    marginHorizontal: Spacing.sm,
    marginVertical: Spacing.xs,
    borderRadius: BorderRadius.md,
  },
  drawerItemLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
  },
});
