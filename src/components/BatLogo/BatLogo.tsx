import React from 'react';
import { View, Text, Image } from 'react-native';
import { styles } from './BatLogoStyles';
import { images } from '../../../assets/images';

const batLogo = images.batLogo;

export function BatLogo() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        BAT PASS GENERETOR
      </Text>
      <Image 
        source={batLogo} 
        style={styles.image}
      />
    </View>
  );
}

export default BatLogo;