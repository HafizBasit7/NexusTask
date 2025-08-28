import React from 'react'
import { StyleSheet, Text, View } from 'react-native'

const settings = () => {
  return (
    <View style = {styles.container}>
      <Text style = {styles.Text}>This is a settings Screen</Text>
    </View>
  )
}

export default settings

const styles = StyleSheet.create({
    container:{
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      // backgroundColor:"red",
      gap:10
    },
    Text:{
      fontSize:20,
      color:"black",
    }
  })