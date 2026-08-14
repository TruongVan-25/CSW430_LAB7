import {View, ScrollView, Alert, ActivityIndicator} from "react-native";
import {Text, IconButton} from 'react-native-paper';
import axios from 'axios';
import { useFocusEffect, useNavigation, useRoute } from "@react-navigation/native";
import {useCallback, useState} from "react";
import {Menu, MenuOptions, MenuOption, MenuTrigger} from 'react-native-popup-menu';
import AsyncStorage from "@react-native-async-storage/async-storage";
export const TransactionDetail = ({navigation, route}) => {
  const {id} = route.params;
  const [data, setData] = useState(null);
  
  const getdata = async() => {
    try{
      const response = await axios.get(`https://kami-backend-5rs0.onrender.com/transactions/${id}`);
      setData(response.data);
    } catch (err){
      console.log("Err: ", err);
      Alert.alert("Error while fetching detail.");
    }
  }
  
  useFocusEffect(
    useCallback(()=>{
      getdata()
    }, [id])
  )

  const onDeletePress = () => {
     Alert.alert(
    "Warning",
    "Are you sure to remove this transaction? This operation can not be returned.",
    [
      {text: "CANCEL", style: "cancel"},
      {text: "DELETE", style: "destructive", onPress: () => deleteTransaction()},
    ])
  }

  const deleteTransaction = async() =>{
    try {
      const token = await AsyncStorage.getItem("token");
      await axios.delete(`https://kami-backend-5rs0.onrender.com/transactions/${data._id}`,
        {headers: {Authorization: `Bearer ${token}`}}
      );
      Alert.alert("Delete transaction successfully");
      navigation.goBack();
    }catch (err) {
      console.log("Err: ", err);
      Alert.alert("Error while deleting.")
    }
  }

  if (!data){
    return <ActivityIndicator size="large" color="#ef506b" style={{marginTop: 50}} />;
  }
  else console.log("Data: ", data);
  return(
    <ScrollView>
      <View style={{backgroundColor: "#ef506b", flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingTop: 50}}>
        <View style={{flexDirection: "row", alignItems: "center"}}>
          <IconButton icon="arrow-left" iconColor="#fff" size={24} onPress={() => navigation.goBack()} />
          <Text style={{fontSize: 30, fontWeight: "bold", color: "white"}}>Transaction Detail</Text>
        </View>
        <Menu>
          <MenuTrigger>
            <IconButton icon='dots-vertical' iconColor="#fff" size={24}/>
          </MenuTrigger>
          <MenuOptions>
            <MenuOption>
              <Text>See more details</Text>
            </MenuOption>
            <MenuOption onSelect={() => onDeletePress()}>
              <Text style={{color: "red"}}>Cancel transaction</Text>
            </MenuOption>
          </MenuOptions>
        </Menu>
      </View>
      {data && <View style={{marginHorizontal: 10, marginTop: 20, flex: 1, justifyContent: "flex-start"}}>
        <View style={{marginBottom: 20, padding: 15, backgroundColor:'white', borderRadius: 20}}>
          <Text style={{fontWeight: 'bold', color: "#ef506b", fontSize: 20}}>Geneal information</Text>
          <View style={{flexDirection: "row", fontSize: 24, flexWrap:"wrap", justifyContent: 'space-between', marginVertical: 2}}><Text style={{fontWeight: "bold", color: 'gray'}}>Transaction code: </Text><Text style={{fontWeight: 'bold'}}>{data.id}</Text></View>
          <View style={{flexDirection: "row", fontSize: 24, flexWrap:"wrap", justifyContent: 'space-between', marginVertical: 2}}><Text style={{fontWeight: "bold", color: 'gray'}}>Customer: </Text><Text style={{fontWeight: 'bold'}}>{data.customer.name}</Text></View>
          <View style={{flexDirection: "row", fontSize: 24, flexWrap:"wrap", justifyContent: 'space-between', marginVertical: 2, paddingTop: 10}}><Text style={{fontWeight: "bold", color: 'gray'}}>Creation time: </Text><Text style={{fontWeight: 'bold'}}>{data.createdAt}</Text></View>
        </View>

        <View style={{marginBottom: 20, padding: 15, backgroundColor:'white', borderRadius: 20}}>
          <Text style={{fontWeight: 'bold', color: "#ef506b", fontSize: 20}}>Service list </Text>
          {data.services.map((s) => {
            return (
              <View style={{flexDirection: "row", fontSize: 24, flexWrap:"wrap", justifyContent: 'space-between', marginVertical: 2}}><Text>{s.name}</Text><Text style={{color:'gray'}}>x {s.quantity}</Text><Text style={{fontWeight: 'bold'}}>{s.price.toLocaleString('vi-VN')} đ</Text></View>
            )
          })}
          <View style={{flexDirection: "row", fontSize: 24, flexWrap:"wrap", justifyContent: 'space-between', marginVertical: 2, paddingTop: 10}}><Text style={{fontWeight: "bold", color: 'gray'}}>Total: </Text><Text style={{fontWeight: 'bold'}}>{data.price.toLocaleString('vi-VN')}đ</Text></View>
        </View>

        <View style={{marginBottom: 20, padding: 15, backgroundColor:'white', borderRadius: 20}}>
          <Text style={{fontWeight: 'bold', color: "#ef506b", fontSize: 20}}>Cost</Text>
          <View style={{flexDirection: "row", fontSize: 24, flexWrap:"wrap", justifyContent: 'space-between', marginVertical: 2}}><Text style={{fontWeight: "bold", color: 'gray'}}>Amount of money</Text><Text style={{fontWeight: 'bold'}}>{data.priceBeforePromotion.toLocaleString('vi-VN')} đ</Text></View>
          <View style={{flexDirection: "row", fontSize: 24, flexWrap:"wrap", justifyContent: 'space-between', marginVertical: 2}}><Text style={{fontWeight: "bold", color: 'gray'}}>Discount: </Text><Text style={{fontWeight: 'bold'}}>{(data.priceBeforePromotion - data.price).toLocaleString('vi-VN')} đ</Text></View>
          <View style={{flexDirection: "row", fontSize: 24, flexWrap:"wrap", justifyContent: 'space-between', marginVertical: 2, paddingTop: 10}}><Text style={{fontWeight: "bold", color: 'black'}}>Total payment: </Text><Text style={{fontWeight: 'bold', color: "#ef506b"}}>{data.price.toLocaleString('vi-VN')} đ</Text></View>
        </View>

      </View>  }
    </ScrollView>
  )
}