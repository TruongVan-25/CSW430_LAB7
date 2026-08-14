import {View, TouchableOpacity, ScrollView, StyleSheet, Alert} from "react-native";
import {Text, TextInput, Button, IconButton} from 'react-native-paper';
import axios from 'axios';
import {useEffect, useState} from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';
export const EditService = ({navigation, route}) => {
  const {id} = route.params;
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  useEffect(()=>{
    const check = async() => {
      const token = await AsyncStorage.getItem("token");
      const response = await axios.get(`https://kami-backend-5rs0.onrender.com/services/${id}`);
      setCurrentUser(response.data);
      setName(response.data.name);
      setPrice(String(response.data.price));
      if (!token) {
        Alert.alert("Unauthorized. You must login first.");
        return;
      }
      if (!response.data){
        Alert.alert("Error while getting edited user.");
        return;
      }
      console.log("Token: ", token);
    };
    check();
  }, []);

  const edit = async() => {
    try {
      const token = await AsyncStorage.getItem('token');
      await axios.put(`https://kami-backend-5rs0.onrender.com/services/${currentUser._id}`, 
                  {id: currentUser._id, name, price: Number(price)}, 
                  {headers : {Authorization: `Bearer ${token}`}});
      Alert.alert("Edit successfully.")
      console.log("Token: ", token);
    } catch (err){
      console.log("Err: ", err);
      Alert.alert("Error while editing.")
    }
  }
  return(
    <ScrollView>
      <View style={[styles.pinkBack, {paddingTop: 50}]}>
        <View style={{flexDirection: "row", alignItems: "center"}}>
          <IconButton icon="arrow-left" iconColor="#fff" size={24} onPress={() => navigation.goBack()} />
          <Text style={styles.header}>Service</Text>
        </View>
      </View>
      <View style={styles.container}>
        <TextInput
          style={styles.inputContainer}
          label="Service name *"
          value={name}
          onChangeText={(name) => setName(name)}
        />
        <TextInput
        style={styles.inputContainer}
          label="Price *"
          value={price}
          onChangeText={(price) => setPrice(price)}
        />

          <Button style={styles.button} 
          mode="contained" buttonColor="#ef506b" textColor="white" onPress={()=> {edit()}}>Update</Button>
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
    fontSize: 40,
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