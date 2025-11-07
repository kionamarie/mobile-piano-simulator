import { StyleSheet, Text, View } from "react-native";
import { TouchableOpacity } from "react-native";
import { Audio } from "expo-av";
import * as ScreenOrientation from "expo-screen-orientation";
import { useFocusEffect } from "expo-router";
import React from "react";

// Store piano key sounds in variables

const a0 = require("../assets/sounds/A0.mp3");
const a1 = require("../assets/sounds/A1.mp3");
const a2 = require("../assets/sounds/A2.mp3");
const a3 = require("../assets/sounds/A3.mp3");
const a4 = require("../assets/sounds/A4.mp3");
const a5 = require("../assets/sounds/A5.mp3");
const a6 = require("../assets/sounds/A6.mp3");
const a7 = require("../assets/sounds/A7.mp3");
const ab1 = require("../assets/sounds/Ab1.mp3");
const ab2 = require("../assets/sounds/Ab2.mp3");
const ab3 = require("../assets/sounds/Ab3.mp3");
const ab4 = require("../assets/sounds/Ab4.mp3");
const ab5 = require("../assets/sounds/Ab5.mp3");
const ab6 = require("../assets/sounds/Ab6.mp3");
const ab7 = require("../assets/sounds/Ab7.mp3");
const b0 = require("../assets/sounds/B0.mp3");
const b1 = require("../assets/sounds/B1.mp3");
const b2 = require("../assets/sounds/B2.mp3");
const b3 = require("../assets/sounds/B3.mp3");
const b4 = require("../assets/sounds/B4.mp3");
const b5 = require("../assets/sounds/B5.mp3");
const b6 = require("../assets/sounds/B6.mp3");
const b7 = require("../assets/sounds/B7.mp3");
const bb0 = require("../assets/sounds/Bb0.mp3");

// Store piano keys and details in an array
const sounds = [
  { name: "A0", soundFile: a0, type: "white" },
  { name: "B0", soundFile: b0, type: "white" },
  { name: "Bb0", soundFile: bb0, type: "black", position: 1 },
  { name: "A1", soundFile: a1, type: "white" },
  { name: "Ab1", soundFile: ab1, type: "black", position: 2 },
  { name: "B1", soundFile: b1, type: "white" },
  { name: "A2", soundFile: a2, type: "white" },
  { name: "Ab2", soundFile: ab2, type: "black", position: 4 },
  { name: "B2", soundFile: b2, type: "white" },
  { name: "A3", soundFile: a3, type: "white" },
  { name: "Ab3", soundFile: ab3, type: "black", position: 6 },
  { name: "B3", soundFile: b3, type: "white" },
  { name: "A4", soundFile: a4, type: "white" },
  { name: "Ab4", soundFile: ab4, type: "black", position: 8 },
  { name: "B4", soundFile: b4, type: "white" },
  { name: "A5", soundFile: a5, type: "white" },
  { name: "Ab5", soundFile: ab5, type: "black", position: 10 },
  { name: "B5", soundFile: b5, type: "white" },
  { name: "A6", soundFile: a6, type: "white" },
  { name: "Ab6", soundFile: ab6, type: "black", position: 12 },
  { name: "B6", soundFile: b6, type: "white" },
  { name: "A7", soundFile: a7, type: "white" },
  { name: "Ab7", soundFile: ab7, type: "black", position: 14 },
  { name: "B7", soundFile: b7, type: "white" },
];

const playSound = async (soundFile) => {
  try {
    const { sound } = await Audio.Sound.createAsync(soundFile);
    await sound.playAsync();

    setTimeout(() => {
      sound.unloadAsync();
    }, 5000);
  } catch (error) {
    console.error("Error playing sound:", error);
  }
};

const piano = () => {
  // For locking the orientation on user device
  useFocusEffect(
    React.useCallback(() => {
      // Lock the orientation to landscape when the screen is focused
      async function lockOrientation() {
        await ScreenOrientation.lockAsync(
          ScreenOrientation.OrientationLock.LANDSCAPE_RIGHT
        );
      }
      lockOrientation();

      return () => {
        // Unlock the orientation when the screen is unfocused
        ScreenOrientation.unlockAsync();
      };
    }, [])
  );

  return (
    <View style={styles.container}>
      <View style={styles.keys_container}>
        {sounds
          .filter((key) => key.type === "white")
          .map((p_key) => (
            <TouchableOpacity
              key={p_key.name}
              style={styles.white_key}
              onPress={() => playSound(p_key.soundFile)}
            />
          ))}

        {sounds
          .filter((key) => key.type === "black")
          .map((p_key) => (
            <TouchableOpacity
              key={p_key.name}
              style={[
                styles.black_key,
                // Position black key based on its order
                { left: p_key.position * 45 - 15 },
              ]}
              onPress={() => playSound(p_key.soundFile)}
            />
          ))}
      </View>
    </View>
  );
};

export default piano;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "black",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  keys_container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "black",
    alignItems: "center",
    position: "relative",
  },
  white_key: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "black",
    height: 250,
    width: 45,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 10,
    borderRadius: 6,
  },
  black_key: {
    position: "absolute",
    top: 0,
    backgroundColor: "black",
    height: 160,
    width: 30,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 10,
    zIndex: 1,
    borderRadius: 6,
  },
});
