import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
  Image,
  TextInput,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Colors, Spacing, BorderRadius, Shadows } from "../../constants/theme";

export default function Home() {
  const featuredProducts = [
    {
      name: "iPhone 14",
      image:
        "https://images.unsplash.com/photo-1603898037225-8e00c947d1f6?auto=format&fit=crop&w=200&q=80",
    },
    {
      name: "MacBook Pro",
      image:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=200&q=80",
    },
    {
      name: "Sony Headphones",
      image:
        "https://images.unsplash.com/photo-1511376777868-611b54f68947?auto=format&fit=crop&w=200&q=80",
    },
    {
      name: "Galaxy Tab S8",
      image:
        "https://images.unsplash.com/photo-1580910051078-9c1f351bb02f?auto=format&fit=crop&w=200&q=80",
    },
  ];

  const promotions = [
    { title: "Summer Sale", description: "Up to 50% off on selected items!" },
    { title: "Free Shipping", description: "On orders above $100" },
  ];

  return (
    <ScrollView style={styles.container}>
      <ImageBackground
        source={{
          uri: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
        }}
        style={styles.hero}
        imageStyle={{ borderBottomLeftRadius: 25, borderBottomRightRadius: 25 }}
      >
        <LinearGradient
          colors={["rgba(37, 99, 235, 0.6)", "rgba(0,0,0,0.55)"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.gradientOverlay}
        />
        <View style={styles.heroContent}>
          <Text style={styles.title}>Welcome to ShopEase</Text>
          <Text style={styles.subtitle}>
            Discover the best products at unbeatable prices
          </Text>
          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Start Shopping</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>

      {/* Stats strip (horizontal) */}
      <View style={styles.statsSection}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>50k+</Text>
            <Text style={styles.statLabel}>Happy Customers</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>48h</Text>
            <Text style={styles.statLabel}>Avg Delivery</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>100%</Text>
            <Text style={styles.statLabel}>Secure Checkout</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>24/7</Text>
            <Text style={styles.statLabel}>Live Support</Text>
          </View>
        </ScrollView>
      </View>

      <View style={styles.infoSection}>
        <Text style={styles.infoTitle}>Why ShopEase?</Text>
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>✓ Fast delivery</Text>
          <Text style={styles.infoText}>✓ Easy returns</Text>
          <Text style={styles.infoText}>✓ Best quality products</Text>
          <Text style={styles.infoText}>✓ Secure payments</Text>
        </View>
      </View>

      <View style={styles.featureSection}>
        <Text style={styles.featureTitle}>Explore Categories</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingVertical: 10 }}
        >
          {["Phones", "Laptops", "Headphones", "Tablets", "Airpods"].map(
            (cat, i) => (
              <View key={i} style={styles.categoryCard}>
                <Text style={styles.categoryText}>{cat}</Text>
              </View>
            )
          )}
        </ScrollView>
      </View>

      <View style={styles.featureSection}>
        <Text style={styles.featureTitle}>Featured Products</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingVertical: 10 }}
        >
          {featuredProducts.map((prod, i) => (
            <View key={i} style={styles.productCard}>
              <Image source={{ uri: prod.image }} style={styles.productImage} />
              <Text style={styles.productName}>{prod.name}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Brands carousel (horizontal) */}
      <View style={styles.brandsSection}>
        <Text style={styles.featureTitle}>Top Brands</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {[
            "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
            "https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg",
            "https://upload.wikimedia.org/wikipedia/commons/0/09/Sony_logo.svg",
            "https://upload.wikimedia.org/wikipedia/commons/0/08/Dell_Logo.svg",
            "https://upload.wikimedia.org/wikipedia/commons/5/5f/Google_2015_logo.svg",
          ].map((logo, idx) => (
            <View key={idx} style={styles.brandCard}>
              <Image source={{ uri: logo }} style={styles.brandImage} />
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={styles.promoSection}>
        <Text style={styles.featureTitle}>Special Offers</Text>
        {promotions.map((promo, i) => (
          <View key={i} style={styles.promoCard}>
            <Text style={styles.promoTitle}>{promo.title}</Text>
            <Text style={styles.promoDesc}>{promo.description}</Text>
          </View>
        ))}
      </View>

      <View style={styles.newsletterSection}>
        <Text style={styles.featureTitle}>Join Our Newsletter</Text>
        <Text style={styles.featureText}>
          Get updates on the latest deals and offers!
        </Text>
        <TextInput
          placeholder="Enter your email"
          style={styles.newsInput}
          keyboardType="email-address"
        />
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Subscribe</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.testimonialSection}>
        <Text style={styles.featureTitle}>What Our Customers Say</Text>
        <View style={styles.testimonialCard}>
          <Text style={styles.testimonialText}>
            "ShopEase is amazing! Fast delivery and excellent products. Highly
            recommend!"
          </Text>
          <Text style={styles.testimonialAuthor}>- Jane D.</Text>
        </View>
        <View style={styles.testimonialCard}>
          <Text style={styles.testimonialText}>
            "The best shopping experience I've had. Customer service is
            top-notch."
          </Text>
          <Text style={styles.testimonialAuthor}>- Mark P.</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          © 2025 ShopEase. All rights reserved.
        </Text>
        <Text style={styles.footerText}>
          Follow us: Facebook | Instagram | Twitter
        </Text>
      </View>
    </ScrollView>
  );
}

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  hero: {
    height: 400,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderBottomLeftRadius: BorderRadius.xl,
    borderBottomRightRadius: BorderRadius.xl,
  },
  heroContent: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    zIndex: 1,
  },
  title: {
    fontSize: 36,
    fontWeight: "800",
    color: Colors.light.textInverse,
    textAlign: "center",
    marginBottom: Spacing.sm,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 18,
    color: Colors.light.textInverse,
    textAlign: "center",
    marginBottom: Spacing.lg,
    opacity: 0.9,
    lineHeight: 24,
  },
  button: {
    backgroundColor: Colors.light.accent,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.full,
    ...Shadows.lg,
    marginBottom: Spacing.sm,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.light.textInverse,
    letterSpacing: 0.5,
  },

  infoSection: {
    padding: Spacing.lg,
    marginTop: Spacing.lg,
    marginHorizontal: Spacing.md,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.light.backgroundSecondary,
    ...Shadows.md,
  },
  infoTitle: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: Spacing.md,
    color: Colors.light.text,
  },
  infoBox: {
    paddingLeft: Spacing.sm,
  },
  infoText: {
    fontSize: 16,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.sm,
    lineHeight: 22,
  },

  featureSection: {
    padding: Spacing.lg,
    marginTop: Spacing.lg,
    marginHorizontal: Spacing.md,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.light.primary,
    ...Shadows.lg,
  },
  featureTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: Colors.light.textInverse,
    marginBottom: Spacing.md,
  },
  featureText: {
    fontSize: 16,
    color: Colors.light.textInverse,
    marginBottom: Spacing.sm,
    opacity: 0.9,
  },

  categoryCard: {
    backgroundColor: Colors.light.backgroundSecondary,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginRight: Spacing.sm,
    ...Shadows.md,
    minWidth: 100,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  categoryText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.primary,
  },
  productCard: {
    width: 160,
    marginRight: Spacing.sm,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: BorderRadius.lg,
    ...Shadows.md,
    padding: Spacing.md,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  productImage: {
    width: 120,
    height: 120,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
  },
  productName: {
    fontSize: 14,
    fontWeight: "600",
    textAlign: "center",
    color: Colors.light.text,
    lineHeight: 18,
  },

  promoSection: {
    padding: Spacing.lg,
    marginTop: Spacing.lg,
    marginHorizontal: Spacing.md,
  },
  promoCard: {
    backgroundColor: "rgba(245, 158, 11, 0.92)",
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.sm,
    ...Shadows.md,
  },
  promoTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.textInverse,
  },
  promoDesc: {
    fontSize: 14,
    color: Colors.light.textInverse,
    marginTop: Spacing.xs,
    opacity: 0.9,
  },

  newsletterSection: {
    padding: Spacing.lg,
    marginTop: Spacing.lg,
    marginHorizontal: Spacing.md,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.light.backgroundSecondary,
    ...Shadows.md,
  },
  newsInput: {
    backgroundColor: Colors.light.backgroundTertiary,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginTop: Spacing.sm,
    marginBottom: Spacing.sm,
    fontSize: 16,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },

  testimonialSection: {
    padding: Spacing.lg,
    marginTop: Spacing.lg,
    marginHorizontal: Spacing.md,
  },
  testimonialCard: {
    backgroundColor: "rgba(255,255,255,0.9)",
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    ...Shadows.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  testimonialText: {
    fontSize: 16,
    color: Colors.light.text,
    fontStyle: "italic",
    marginBottom: Spacing.sm,
    lineHeight: 22,
  },
  testimonialAuthor: {
    fontSize: 14,
    color: Colors.light.textMuted,
    textAlign: "right",
    fontWeight: "600",
  },

  footer: {
    padding: Spacing.lg,
    marginTop: Spacing.lg,
    alignItems: "center",
  },
  footerText: {
    fontSize: 14,
    color: Colors.light.textMuted,
    textAlign: "center",
    marginBottom: Spacing.xs,
  },

  // New sections
  statsSection: {
    marginTop: Spacing.lg,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },
  statCard: {
    backgroundColor: "rgba(255,255,255,0.9)",
    borderWidth: 1,
    borderColor: Colors.light.border,
    borderRadius: BorderRadius.full,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    marginRight: Spacing.sm,
    ...Shadows.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  statNumber: {
    fontSize: 16,
    fontWeight: "800",
    color: Colors.light.primary,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.light.textSecondary,
    marginTop: 2,
  },

  brandsSection: {
    padding: Spacing.lg,
    marginTop: Spacing.lg,
    marginHorizontal: Spacing.md,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.light.backgroundSecondary,
    ...Shadows.md,
  },
  brandCard: {
    width: 90,
    height: 60,
    marginRight: Spacing.sm,
    borderRadius: BorderRadius.md,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: Colors.light.border,
    alignItems: "center",
    justifyContent: "center",
    ...Shadows.sm,
  },
  brandImage: {
    width: 70,
    height: 30,
    resizeMode: "contain",
  },
});
