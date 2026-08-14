import {View, TouchableOpacity, ScrollView, StyleSheet, Alert} from "react-native";
import {Text, TextInput, Button,IconButton } from 'react-native-paper';
import axios from 'axios';
import {useEffect, useState} from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';
export const AddCustomer = ({navigation}) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(()=>{
    const check = async() => {
      const token = await AsyncStorage.getItem("token");
      if (!token) {
        Alert.alert("Unauthorized. You must login first.");
        return;
      }
      console.log("Token: ", token);
    };
    check();
  }, []);

  const add = async() => {
    if (!name  || !phone) {
      Alert.alert("You must fill in both name and phone.");
      return;
    }
    try {
      const token = await AsyncStorage.getItem("token");
      await axios.post("https://kami-backend-5rs0.onrender.com/customers", 
                  {name, phone}, 
                  {headers : {Authorization: `Bearer ${token}`}});
      Alert.alert("Add successfully.")
      console.log("Token: ", token);
    } catch (err){
      console.log("Err: ", err);
      Alert.alert("Error while adding.")
    }
  }
  return(
    <ScrollView>
      <View style={[styles.pinkBack, {paddingTop: 50}]}>
        <View style={{flexDirection: "row", alignItems: "center"}}>
          <IconButton icon="arrow-left" iconColor="#fff" size={24} onPress={() => navigation.goBack()} />
          <Text style={styles.header}> Add customer</Text>
        </View>
      </View>
      <View style={styles.container}>
        <TextInput
          style={styles.inputContainer}
          label="Customer name *"
          placeholder="Input your customer's name"
          value={name}
          onChangeText={(name) => setName(name)}
        />
        <TextInput
        style={styles.inputContainer}
          label="Phone *"
          placeholder="Input phone name"
          value={phone}
          onChangeText={(phone) => setPhone(phone)}
        />

          <Button style={styles.button} 
          mode="contained" buttonColor="#ef506b" textColor="white" onPress={()=> {add()}}>Add</Button>
        </View>
    </ScrollView>
  )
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
    fontSize: 30,
    fontWeight: "bold",
    color: "white",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  inputContainer: {
    width: "90%",

    marginTop: 20,
    borderRadius: 10,
  }
})