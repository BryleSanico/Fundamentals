import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
export default function CatchAllProductDetails() {
    const { rest } = useLocalSearchParams<{rest: string[]}>();
  return (
    <View style={styles.container}>
      <Text>Catch All Product </Text>
      <Text>Product {rest.join("/")} </Text>
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    }
})