import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { useCart } from "../../context/CartContext";
import { Colors, Spacing, BorderRadius, Shadows } from "../../constants/theme";

export default function SubmittedCart() {
  const { submittedCarts } = useCart();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Submitted Carts</Text>
      {submittedCarts.length === 0 ? (
        <Text style={styles.noCartText}>No carts submitted yet.</Text>
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {submittedCarts.map((cart) => (
            <View key={cart.id} style={styles.cartBox}>
              <View style={styles.header}>
                <Text style={styles.cartDate}>{cart.date}</Text>
                <Text style={styles.cartTotal}>
                  Total: ${cart.total.toFixed(2)}
                </Text>
              </View>
              <View style={styles.itemsContainer}>
                {cart.items.map((item) => (
                  <View key={item.id} style={styles.itemRow}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemQuantity}>x {item.quantity}</Text>
                    <Text style={styles.itemPrice}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
    paddingTop: 40,
    paddingHorizontal: Spacing.md,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: Spacing.lg,
    color: Colors.light.primary,
    letterSpacing: -0.5,
  },
  noCartText: {
    fontSize: 18,
    color: Colors.light.textSecondary,
    textAlign: "center",
    marginTop: Spacing.xxl,
    lineHeight: 24,
  },
  scrollContainer: {
    paddingBottom: Spacing.lg,
  },
  cartBox: {
    backgroundColor: Colors.light.backgroundSecondary,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    ...Shadows.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.sm,
    alignItems: "center",
  },
  cartDate: {
    fontSize: 14,
    color: Colors.light.textMuted,
    fontWeight: "500",
  },
  cartTotal: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.success,
  },
  itemsContainer: {
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
    paddingTop: Spacing.sm,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: Spacing.xs,
    alignItems: "center",
  },
  itemName: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
    flex: 2,
    lineHeight: 20,
  },
  itemQuantity: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    flex: 1,
    textAlign: "center",
    fontWeight: "500",
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.light.primary,
    flex: 1,
    textAlign: "right",
  },
});
