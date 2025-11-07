import { StatusBar } from "expo-status-bar";
import { Image, StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";
import logo from "../assets/logo.png";

export default function App() {
  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.image} />
      <Text style={styles.title}>Piano Simulator</Text>
      <Link href={"/piano"} style={[styles.button, styles.buttonText]}>
        Play
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgba(13, 21, 12, 1)",
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    position: "absolute",
    backgroundColor: "darkgoldenrod",
    padding: 30,
    borderRadius: 10,
    borderColor: "rgba(233, 207, 80, 1)",
    borderWidth: 2,
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
    bottom: 650,
    fontFamily: "Futura",
  },
  button: {
    position: "absolute",
    top: 650,
    width: 100,
    height: 50,
    backgroundColor: "darkgoldenrod",
    borderRadius: 8,
    borderColor: "rgba(233, 207, 80, 1)",
    borderWidth: 2,
  },
  buttonText: {
    textAlign: "center",
    paddingVertical: 7,
    color: "white",
    fontWeight: "bold",
    fontSize: 24,
    fontFamily: "Futura",
  },
  image: {
    width: "100%",
    height: 500,
    marginBottom: 15,
  },
});
