import React from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';

import SketchCanvas from '@sourcetoad/react-native-sketch-canvas';

function App(): React.JSX.Element
{
  return (
    <View style={{flex: 1, backgroundColor: 'red', padding: 20}}>
      <Text style={{fontSize: 30, color: 'white'}}>Sketch Canvas</Text>
      <SketchCanvas 
        containerStyle={{flex: 1, backgroundColor: 'white', borderWidth: 2, borderColor: 'black'}}
        canvasStyle={{backgroundColor: 'lightblue'}}
        defaultStrokeIndex={0}
        defaultStrokeWidth={5}
      />
    </View>
  );
}

export default App;
