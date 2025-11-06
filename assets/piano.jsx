import { StyleSheet, Text, View } from 'react-native'
import { TouchableOpacity } from 'react-native'
import { Audio } from 'expo-av';

const a4 = require('../../assets/sounds/a4.mp3')
const b4 = require('../../assets/sounds/b4.mp3')
const c4 = require('../../assets/sounds/c4.mp3')
// const d3 = require('../../assets/sounds/d3.m4a')
const d4 = require('../../assets/sounds/d4.mp3')
const e4 = require('../../assets/sounds/e4.mp3')
const f4 = require('../../assets/sounds/f4.mp3')
const g4 = require('../../assets/sounds/g4.mp3')

const sounds = [
  { name: 'C', soundFile: c4 },
  { name: 'D', soundFile: d4 },
  { name: 'E', soundFile: e4 },
  { name: 'F', soundFile: f4 },
  // { name: 'D3', soundFile: d3 },
  { name: 'G', soundFile: g4 },
  { name: 'A', soundFile: a4 },
  { name: 'B', soundFile: b4 },
];

const playSound = async (soundFile) => {
    try {
      const { sound } = await Audio.Sound.createAsync(soundFile);
      await sound.playAsync();

      setTimeout(() => {
        sound.unloadAsync();
      }, 5000);

    }
    catch (error) {
      console.error('Error playing sound:', error);
    }
  }



const drawer_b = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Piano Simulator</Text>
      <View style={styles.keys_container}>
      {sounds.map((p_key) => (
      <TouchableOpacity
        key={p_key.name}
        style={styles.button}
        onPress={() => playSound(p_key.soundFile)}
      >
      <Text style={styles.buttonText}>{p_key.name}</Text>
      </TouchableOpacity>
      ))}
      </View>
    </View>
  )
}

export default drawer_b

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'black',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    keys_container: {
        backgroundColor: 'black',
        flexDirection: 'row',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    title: {
        color: 'floralwhite',
        fontSize: 32,
        fontWeight: 'bold'
    },
    button: {
      alignItems: 'bottom',
      justifyContent: 'center',
      backgroundColor: 'white', // Button color
      borderWidth: 2,
      paddingVertical: 10,
      paddingHorizontal: 10,
      height: 200,
      borderRadius: 8,
      width: 50,
    },
    buttonText: {
      fontSize: 30,
      color: 'black', // Button text color
      fontWeight: 'bold',
      paddingTop: 80,
    }
})


