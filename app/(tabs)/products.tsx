import React, { useState } from "react";
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Dimensions,
} from "react-native";
import { useCart } from "../../context/CartContext";
import { Colors, Spacing, BorderRadius, Shadows } from "../../constants/theme";

type Product = {
  id: number;
  name: string;
  price: number;
  shipping: string;
  category: string;
  available: number;
};

type CartItem = Product & { quantity: number };

const categories: string[] = [
  "All",
  "Phones",
  "Laptops",
  "Headphones",
  "Tablets",
  "Airpods",
  "Smartphones",
  "Desktops",
  "iPads",
  "Routers",
  "Modems",
];

const initialProducts: Product[] = [
  {
    id: 1,
    name: "Apple iPhone 14",
    price: 999,
    shipping: "Free Shipping",
    category: "Phones",
    available: 5,
  },
  {
    id: 2,
    name: "Samsung Galaxy S22",
    price: 799,
    shipping: "Standard Shipping",
    category: "Phones",
    available: 3,
  },
  {
    id: 3,
    name: "Google Pixel 7",
    price: 599,
    shipping: "Free Shipping",
    category: "Phones",
    available: 4,
  },
  {
    id: 4,
    name: "Sony Headphones",
    price: 349,
    shipping: "Express Shipping",
    category: "Headphones",
    available: 6,
  },
  {
    id: 5,
    name: "Dell XPS 13 Laptop",
    price: 1199,
    shipping: "Free Shipping",
    category: "Laptops",
    available: 2,
  },
  {
    id: 6,
    name: "Apple MacBook Pro",
    price: 1299,
    shipping: "Express Shipping",
    category: "Laptops",
    available: 3,
  },
  {
    id: 7,
    name: "Samsung Galaxy Tab S8",
    price: 699,
    shipping: "Standard Shipping",
    category: "Tablets",
    available: 4,
  },
  {
    id: 8,
    name: "Apple AirPods Pro",
    price: 249,
    shipping: "Free Shipping",
    category: "Airpods",
    available: 10,
  },
  {
    id: 9,
    name: "iPad Air",
    price: 599,
    shipping: "Free Shipping",
    category: "iPads",
    available: 5,
  },
];

export default function App() {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const { addSubmittedCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [cart, setCart] = useState<CartItem[]>([]);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product: Product) => {
    if (product.available <= 0) return;
    setProducts(
      products.map((p) =>
        p.id === product.id ? { ...p, available: p.available - 1 } : p
      )
    );
    const cartItem = cart.find((p) => p.id === product.id);
    if (cartItem) {
      setCart(
        cart.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (product: CartItem) => {
    setProducts(
      products.map((p) =>
        p.id === product.id ? { ...p, available: p.available + 1 } : p
      )
    );
    if (product.quantity === 1) {
      setCart(cart.filter((p) => p.id !== product.id));
    } else {
      setCart(
        cart.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity - 1 } : p
        )
      );
    }
  };

  const submitCart = () => {
    if (cart.length === 0) return;
    const total = cart.reduce((sum, p) => sum + p.price * p.quantity, 0);
    const newCart = {
      id: Date.now(),
      items: cart,
      total,
      date: new Date().toLocaleString(),
    };
    addSubmittedCart(newCart);
    setCart([]);
    setShowSuccessModal(true);
  };

  return (
    <View style={styles.container}>
      <View style={styles.cartCounter}>
        <Text style={styles.cartText}>
          Cart: {cart.reduce((sum, p) => sum + p.quantity, 0)} items
        </Text>
      </View>

      <TextInput
        style={styles.searchBar}
        placeholder="Search products..."
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <View style={styles.categoriesWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 10 }}
        >
          {categories.map((category, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.categoryButton,
                selectedCategory === category && styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 16,
          paddingBottom: 260,
          marginTop: 10,
        }}
      >
        {filteredProducts.map((product: Product) => (
          <View key={product.id} style={styles.productCard}>
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.productPrice}>${product.price}</Text>
            <Text style={styles.productShipping}>{product.shipping}</Text>
            <Text style={styles.availableText}>
              Available: {product.available}
            </Text>
            <TouchableOpacity
              style={styles.button}
              onPress={() => addToCart(product)}
              disabled={product.available === 0}
            >
              <Text style={styles.buttonText}>
                {product.available === 0 ? "OUT OF STOCK" : "ADD TO CART"}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </ScrollView>

      {cart.length > 0 && (
        <View style={styles.cartContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 10,
              alignItems: "flex-start",
              paddingBottom: 10,
            }}
          >
            {cart.map((product: CartItem) => (
              <View key={product.id} style={styles.cartItemBox}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productQuantity}>x {product.quantity}</Text>
                <View style={{ flex: 1 }} />
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removeFromCart(product)}
                >
                  <Text style={styles.buttonText}>REMOVE</Text>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
          <TouchableOpacity style={styles.submitButton} onPress={submitCart}>
            <Text style={styles.submitButtonText}>SUBMIT CART</Text>
          </TouchableOpacity>
        </View>
      )}

      {showSuccessModal && (
        <View style={styles.overlay}>
          <View style={styles.successBox}>
            <Text style={styles.successText}>Cart submitted successfully!</Text>
            <TouchableOpacity
              style={styles.okButton}
              onPress={() => setShowSuccessModal(false)}
            >
              <Text style={styles.okButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
}

const { width } = Dimensions.get("window");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  cartCounter: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.light.backgroundSecondary,
    marginBottom: Spacing.sm,
    borderRadius: BorderRadius.lg,
    marginHorizontal: Spacing.md,
    ...Shadows.sm,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  cartText: {
    fontSize: 16,
    fontWeight: "600",
    color: Colors.light.text,
    textAlign: "center",
  },
  searchBar: {
    backgroundColor: Colors.light.backgroundSecondary,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
    fontSize: 16,
    ...Shadows.sm,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  categoriesWrapper: {
    height: 50,
    marginBottom: Spacing.sm,
    paddingHorizontal: Spacing.sm,
  },
  categoryButton: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.light.backgroundTertiary,
    marginRight: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  categoryButtonActive: {
    backgroundColor: Colors.light.primary,
    ...Shadows.sm,
  },
  categoryText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    fontWeight: "600",
  },
  categoryTextActive: {
    color: Colors.light.textInverse,
  },
  productCard: {
    marginBottom: Spacing.lg,
    padding: Spacing.lg,
    backgroundColor: Colors.light.backgroundSecondary,
    borderRadius: BorderRadius.lg,
    ...Shadows.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  productName: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.text,
    marginBottom: Spacing.xs,
    lineHeight: 22,
  },
  productPrice: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.light.primary,
    marginBottom: Spacing.xs,
  },
  productShipping: {
    fontSize: 14,
    color: Colors.light.textMuted,
    marginBottom: Spacing.xs,
  },
  availableText: {
    fontSize: 14,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.md,
    fontWeight: "600",
  },
  button: {
    backgroundColor: Colors.light.primary,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    ...Shadows.sm,
  },
  buttonText: {
    color: Colors.light.textInverse,
    fontWeight: "700",
    fontSize: 14,
    textAlign: "center",
    letterSpacing: 0.5,
  },
  cartContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.light.backgroundSecondary,
    paddingVertical: Spacing.md,
    borderTopColor: Colors.light.border,
    borderTopWidth: 1,
    ...Shadows.lg,
    maxHeight: 240,
  },
  cartItemBox: {
    width: 160,
    padding: Spacing.md,
    marginRight: Spacing.sm,
    borderRadius: BorderRadius.lg,
    backgroundColor: Colors.light.primary,
    justifyContent: "flex-start",
    height: 140,
    alignItems: "center",
    ...Shadows.sm,
  },
  productQuantity: {
    fontSize: 14,
    color: Colors.light.textInverse,
    marginTop: Spacing.xs,
    fontWeight: "600",
  },
  removeButton: {
    backgroundColor: Colors.light.error,
    width: 100,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    marginTop: Spacing.xs,
    ...Shadows.sm,
  },
  submitButton: {
    backgroundColor: Colors.light.success,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    alignItems: "center",
    marginTop: Spacing.sm,
    marginHorizontal: Spacing.md,
    ...Shadows.md,
  },
  submitButtonText: {
    color: Colors.light.textInverse,
    fontWeight: "700",
    fontSize: 16,
    letterSpacing: 0.5,
  },
  overlay: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.light.overlay,
    justifyContent: "center",
    alignItems: "center",
  },
  successBox: {
    backgroundColor: Colors.light.backgroundSecondary,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    ...Shadows.xl,
    alignItems: "center",
    marginHorizontal: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  successText: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.success,
    marginBottom: Spacing.md,
    textAlign: "center",
  },
  okButton: {
    backgroundColor: Colors.light.primary,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.md,
    ...Shadows.sm,
  },
  okButtonText: {
    color: Colors.light.textInverse,
    fontWeight: "700",
    fontSize: 16,
  },
});
