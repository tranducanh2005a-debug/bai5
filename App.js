import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';

export default function App() {
  const [bgColor, setBgColor] = useState('green'); // state background cha

  const renderButton = (title, color) => (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: color }]}
      onPress={() => setBgColor(color)}
    >
      <Text
        style={[
          styles.text,
          { color: color === 'yellow' ? 'black' : 'white' },
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={[styles.container, { backgroundColor: bgColor }]}>
        {renderButton('GREEN', 'green')}
        {renderButton('BLUE', 'blue')}
        {renderButton('BROWN', 'brown')}
        {renderButton('YELLOW', 'yellow')}
        {renderButton('RED', 'red')}
        {renderButton('BLACK', 'black')}
      </View>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  button: {
    width: '80%',
    paddingVertical: 30,
    borderRadius: 6,
    marginVertical: 8,
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});
