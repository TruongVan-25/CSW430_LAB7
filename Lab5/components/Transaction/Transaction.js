import axios from 'axios';
import {View,TouchableOpacity, Alert, FlatList, Image, ScrollView} from "react-native";
import {Text, Button, Avatar, IconButton} from "react-native-paper";
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import {useState, useCallback} from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

const Item = ({item, navigation}) => {
    return (
      <TouchableOpacity onPress={()=>navigation.navigate('TransactionDetail', {id: item._id})}>
        <View style={{paddingVertical:10, paddingHorizontal: 10, marginBottom: 10, borderColor: "grey", borderWidth: 0.5, flexDirection: "row", justifyContent: "space-between", borderRadius: 10}}>
          <View style={{width:250}}>
            <Text style={{fontWeight:'bold'}}>{item.id} - {item.createdAt} - {item.status}</Text>
            {item.services.map((s)=>{
              return (
                <View><Text>- {s.name}</Text></View>
              )
            })}
            <Text style={{color: 'gray'}}>Customer: {item.customer.name}</Text>
          </View>
          <View style={{justifyContent: 'center', alignItems: 'center', alignContent: 'center'}}>
            <Text style={{color: "#ef506b", fontWeight:'bold'}}>{item.price.toLocaleString('vi-VN')}đ</Text>
          </View>
        </View>
      </TouchableOpacity>
    )
  }

export const Transaction = () => {
  const navigation = useNavigation();
  const [data, setData] = useState([]);
  const getService = async() => {
    try {
      const token = await AsyncStorage.getItem("token");
      const response = await axios.get("https://kami-backend-5rs0.onrender.com/transactions");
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
  console.log("Data: ", data);

  return (
      <View style={{flex:1, backgroundColor: "#ffffff", position: 'relative'}} >
        <View style={{width: "100%", paddingTop:50, paddingHorizontal:20, marginBottom: 20, paddingBottom:20, justifyContent: "space-between", flexDirection:"row", backgroundColor: "#ef506b"}}>
          <View><Text style={{fontWeight: "bold", color:"white", fontSize: 30}}>Transaction</Text></View>
        </View>
        <FlatList style={{flex:1, marginHorizontal:20}}
          data={data}
          renderItem={({item}) => <Item item={item} navigation={navigation} />}
          keyExtractor={item => item._id}
        />
        <TouchableOpacity onPress={() => navigation.navigate("AddTransaction")}>
          <View style={{position:"absolute", right: 20, bottom: 20, borderRadius: 50, 
            width: 50, height: 50, backgroundColor: "#ef506b",
            justifyContent: "center", alignItems: "center"}}>
              <Text style={{color: "white", fontSize:40}}>+</Text>
          </View>
        </TouchableOpacity>
      </View>
  );
}