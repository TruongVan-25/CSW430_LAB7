import axios from 'axios';
import {View,TouchableOpacity, StyleSheet, Alert, FlatList, Image, ScrollView} from "react-native";
import {Text, Button, Avatar} from "react-native-paper";
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import {useState, useCallback} from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

const Item = ({item, navigation}) => {
    return (
      <TouchableOpacity onPress={()=>navigation.navigate('ServiceDetail', {id: item._id})}>
        <View  style={styles.serviceBox}>
          <View><Text  style={{fontWeight: "bold"}}>{item.name}</Text></View>
          <View><Text>{item.price.toLocaleString('vi-VN')}đ</Text></View>
        </View>
      </TouchableOpacity>
    )
  }

export const Home = () => {
  const navigation = useNavigation();
  const [data, setData] = useState([]);
  const [userName, setUserName] = useState("");
  const getService = async() => {
    try {
      const token = await AsyncStorage.getItem("token");
      const name = await AsyncStorage.getItem("userName");
      setUserName(name);
      const response = await axios.get("https://kami-backend-5rs0.onrender.com/services",
      {headers: {Authorization : `Bearer ${token}`}});
      setData(response.data)
    } catch (err) {
      console.log("Err: ", err);
      Alert.alert("Something went wrong, please reload.")
    }
  }
  useFocusEffect (
    useCallback(()=>{
      getService()
    }, []) 
  );  
  return (
    <View style={styles.container}>
      <View style={[styles.head, styles.pinkBack]}>
        <View><Text style={{fontWeight: "bold", color:"white", fontSize: 24}}>{userName}</Text></View>
        <TouchableOpacity><Avatar.Icon size={24} icon="account" /></TouchableOpacity>
      </View>
      <Image style={styles.logo} 
          source={require('../../assets/logo.png')}
          resizeMode="contain"
        />
      <View style={styles.logoArea}>
        <Text  style={{fontWeight: "bold"}}>Service list: </Text>
        <Button style={styles.addButton} labelStyle={{fontSize:20}} mode="contained" buttonColor="#ef506b" textColor="white" onPress={()=>navigation.navigate("AddService")}>+</Button>
      </View>
      <FlatList
        style={{flex:1, marginHorizontal:20}}
        data={data}
        renderItem={({item}) => <Item item={item} navigation={navigation} />}
        keyExtractor={item => item._id}
      />
    </View>

  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor: "#ffffff"
  },
  logo: {
    width: "auto",
    height: 100,
    
  },
  head: {
    width: "100%",
    paddingTop:50,
    paddingHorizontal:20,
    paddingBottom:20,
    justifyContent: "space-between",
    flexDirection:"row",

  },
  logoArea: {
    marginVertical: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal:20
  },
  addButton: {
    width:10,
    borderRadius:50
  },
  serviceBox: {
    width: "auto",
    paddingVertical:15,
    paddingHorizontal: 10,
    marginBottom: 10,
    borderColor: "grey",
    borderWidth: 0.5,
    flexDirection: "row",
    justifyContent: "space-between",
    borderRadius: 10
  },
  pinkText: {
    color: "#ef506b",
  },
  pinkBack: {
    backgroundColor: "#ef506b",
  },
})