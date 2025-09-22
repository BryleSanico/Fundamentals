import { Link } from 'expo-router'
import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

export default function Product() {
  return (
    <View style={styles.container}>
      <Text>Product</Text>
      <Link href="/product/1"> Product 1</Link>
      <Link href="/product/2"> Product 2</Link>
      <Link href="/product/3"> Product 3</Link>

      {/* Cath All Segments routing */}
      <Link href="/product/best-seller/playstation-5"> Playstation 5 (Best Seller)</Link>
      <Link href="/product/deals/black-friday/playstation-5"> Playstation 5 (Deals) </Link>
      <Link href="/product/search/playstation-5"> Playstation 5 (Search) </Link>
    </View>
  )
}

const styles = StyleSheet.create({
     container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 20
    }
})