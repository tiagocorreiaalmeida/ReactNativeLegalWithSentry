import * as React from 'react';
import { Button, View } from 'react-native';
import { ReactNativeLegal } from 'react-native-legal';

function launchNotice() {
  ReactNativeLegal.launchLicenseListScreen('OSS Notice');
}


export default function HomeScreen() {
  return (
    <View style={{flex:1,alignItems:"center",justifyContent:"center"}}>
      <Button onPress={launchNotice} title="Open source licenses" />
    </View>
  );
}

