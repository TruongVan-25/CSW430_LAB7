import axios from 'axios';
import {View, StyleSheet, } from "react-native";
import {Text, Button, IconButton} from "react-native-paper";
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
export const Setting = () => {
  const navigation = useNavigation();
  const handleLogout = async () => {
    await AsyncStorage.removeItem("token");
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  };
  return (
    <View style={styles.container}>
     <View style={[styles.pinkBack, {paddingTop: 50}]}>
      <View style={{flexDirection: "row", alignItems: "center"}}>
        <IconButton icon="arrow-left" iconColor="#fff" size={24} onPress={() => navigation.goBack()} />
        <Text style={styles.header}>Setting</Text>
      </View>
    </View>
      <View style={styles.formArea}>
          <Button style={styles.button} 
            mode="contained" buttonColor="#ef506b" textColor="white" onPress={()=> {handleLogout()}}>Logout</Button>
      </View>
    </View>)

}

const styles = StyleSheet.create({
  pinkText: {
    color: "#ef506b",
  },
  pinkBack: {
    backgroundColor: "#ef506b",
  },
  button: {
    marginTop: 20,
    width: 350,
    height: 50,
    alignContent: "center",
    textAlign: "center"
  },
  header: {
    fontSize: 40,
    fontWeight: "bold",
    color: "white"
  },
  head: {
    width: "100%",
    paddingTop:50,
    paddingHorizontal:20,
    paddingBottom:20,
    position: "fix",
    top: 0

  },
  container: {
    flex: 1,
  },
  formArea : {
    flex: 1,
    alignItems: 'center'
  },
  inputContainer: {
    width: 350,

    marginTop: 20,
    borderRadius: 10,
  }
})