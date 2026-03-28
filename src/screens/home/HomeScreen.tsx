import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Fitness Mobile</Text>
      <Text style={styles.subtitle}>Track workouts, nutrition, and progress.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 10
  },
  subtitle: {
    color: "#4B5563",
    fontSize: 16
  }
});
