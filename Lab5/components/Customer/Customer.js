import axios from 'axios';
import {View,TouchableOpacity, StyleSheet, Alert, FlatList, Image, ScrollView} from "react-native";
import {Text, Button, Avatar, IconButton} from "react-native-paper";
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import {useState, useCallback} from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';

const Item = ({item, navigation, totals}) => {
    return (
      <TouchableOpacity onPress={()=>navigation.navigate("CustomerDetail", {id: item._id})}>
        <View  style={styles.serviceBox}>
          <View style={styles.left}>
            <View style={styles.textContainer}><Text>Customer: </Text><Text style={{fontWeight:"bold"}}>{item.name}</Text></View>
            <View style={styles.textContainer}><Text>Phone: </Text><Text style={{fontWeight:"bold"}}>{item.phone}</Text></View>
            <View style={styles.textContainer}><Text>Total money: </Text><Text style={[styles.pinkText, {fontWeight:"bold"}]}>{Number(totals[item._id] ?? 0).toLocaleString('vi-VN')}</Text></View>
          </View>
          <View style={styles.right}>
            <IconButton icon="crown" iconColor="#ef506b" size={24}>Guest</IconButton>
            <Text style={styles.pinkText}>Guest</Text>
          </View>
        </View>
      </TouchableOpacity>
    )
  }

export const Customer = () => {
  const navigation = useNavigation();
  const [data, setData] = useState([]);
  const [totals, setTotals] = useState({});
  const getService = async() => {
    try {
      const response = await axios.get("https://kami-backend-5rs0.onrender.com/customers");
      setData(response.data)
    } catch (err) {
      console.log("Err: ", err);
      Alert.alert("Something went wrong, please reload.")
    }
  }
  const getTransactions = async () => {
  try {
    const response = await axios.get("https://kami-backend-5rs0.onrender.com/transactions");
    const sum = {};
    response.data.forEach(t => {
      if (t.status === 'cancelled') return;     
      const cid = t.customer?._id;
      if (!cid) return;    
      sum[cid] = (sum[cid] || 0) + t.price;
    });
    setTotals(sum);
  } catch (err) {
    console.log("Err: ", err);
  }
};
  useFocusEffect (
    useCallback(()=>{
      getService();
      getTransactions();
    }, []) 
  );
  console.log("Data: ", data);  
  
  return (
    
    <View style={styles.container}>
      <View style={[styles.head, styles.pinkBack]}>
        <View><Text style={{fontWeight: "bold", color:"white", fontSize: 30}}>Customer</Text></View>
      </View>
      <FlatList
        style={{flex:1, marginHorizontal:20}}
        data={data}
        renderItem={({item}) => <Item item={item} navigation={navigation} totals={totals} />}
        keyExtractor={item => item._id}
      />
      <TouchableOpacity  style={{position: 'absolute', right: 20, bottom: 20}} onPress={()=>navigation.navigate("AddCustomer")}>
        <View style={[styles.addButton, styles.pinkBack]}><Text style={{fontSize:30, fontWeight: 'bold', color:"white"}}>+</Text></View>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    backgroundColor: "#ffffff",
    position: 'relative'
  },
  right: {
    alignItems: 'center',
    alignContent: 'center',
    justifyContent: 'center'
  },
   textContainer: {
    flexDirection: "row",
    fontSize: 24,
    flexWrap:"wrap",
    paddingVertical:2
  },
  head: {
    width: "100%",
    paddingTop:50,
    paddingHorizontal:20,
    paddingBottom:20,
    justifyContent: "space-between",
    flexDirection:"row",
    marginBottom: 20
  },
  
  addButton: {
    width:50,
    height:50,
    borderRadius:50,
    justifyContent: 'center',
    alignItems: 'center'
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