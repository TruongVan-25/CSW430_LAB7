import axios from 'axios';
import {View, ScrollView, StyleSheet, Alert} from "react-native";
import {Text, TextInput, Button} from "react-native-paper";
import {useState} from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
export const Login = () => {
  const navigation = useNavigation();
  const [phone, setPhone] = useState("");
  const [pass, setPass] = useState("");
  const auth = async() => {  
    if (!pass || !phone) {
      Alert.alert("You must fill in all fields to login.");
      return;
    }
    let token="";
    try {
      const response = await axios.post(
        "https://kami-backend-5rs0.onrender.com/auth" , 
        {phone, password: pass}
      );
      token=response.data.token;
      await AsyncStorage.setItem("token", token);
      await AsyncStorage.setItem("userName", response.data.name)
      Alert.alert("Login successfully.","",
      [
      {text: 'OK', onPress: () =>     navigation.navigate('MainTab', {name: 'MainTab'})}]
      )
    } catch (err){
      console.log("Err: ", err)
      Alert.alert("Fail to login")
    }
  }
  return (
    <View style={styles.container}>
      <View style={[styles.head, styles.pinkBack]}></View>
      <View style={styles.formArea}>
        <Text style={[styles.pinkText,styles.header]}>Login</Text>
        <TextInput
          style={styles.inputContainer}
          placeholder="Phone"
          value={phone}
          onChangeText={(phone) => setPhone(phone)}
        />
        <TextInput
        style={styles.inputContainer}
          placeholder="Password"
          value={pass}
          secureTextEntry
          right={<TextInput.Icon icon="eye" />}
          onChangeText={(pass) => setPass(pass)}
        />

          <Button style={styles.button} 
            mode="contained" buttonColor="#ef506b" textColor="white" 
            onPress={()=> {auth()}}>Login</Button>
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
    fontSize: 50,
    fontWeight: "bold"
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
    justifyContent: "center",
    alignItems: "center"
  },
  inputContainer: {
    width: 350,

    marginTop: 20,
    borderRadius: 10,
  }
})