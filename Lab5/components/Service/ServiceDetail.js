import {View, ScrollView, StyleSheet, Alert, ActivityIndicator} from "react-native";
import {Text, IconButton} from 'react-native-paper';
import axios from 'axios';
import { useFocusEffect } from "@react-navigation/native";
import {useCallback, useState} from "react";
import {Menu, MenuOptions, MenuOption, MenuTrigger} from 'react-native-popup-menu';
import AsyncStorage from "@react-native-async-storage/async-storage";
export const ServiceDetail = ({navigation, route}) => {
  const {id} = route.params;
  const [data, setData] = useState(null);
  
  const getdata = async() => {
    try{
      const response = await axios.get(`https://kami-backend-5rs0.onrender.com/services/${id}`);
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
    "Are you sure to remove this service? This operation can not be returned.",
    [
      {text: "CANCEL", style: "cancel"},
      {text: "DELETE", style: "destructive", onPress: deleteService},
    ])
  }

  const deleteService = async() =>{
    try {
      const token = await AsyncStorage.getItem("token");
      await axios.delete(`https://kami-backend-5rs0.onrender.com/services/${data._id}`,
        {headers: {Authorization: `Bearer ${token}`}}
      );
      Alert.alert("Delete service successfully");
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
      <View style={[styles.pinkBack, styles.headerRow, {paddingTop: 50}]}>
        <View style={{flexDirection: "row", alignItems: "center"}}>
          <IconButton icon="arrow-left" iconColor="#fff" size={24} onPress={() => navigation.goBack()} />
          <Text style={styles.header}>Service Detail</Text>
        </View>
        <Menu>
          <MenuTrigger>
            <IconButton icon='dots-vertical' iconColor="#fff" size={24}/>
          </MenuTrigger>
          <MenuOptions>
            <MenuOption onSelect={()=> navigation.navigate("EditService", {id: data._id})}>
              <Text style={styles.menuText}>Edit</Text>
            </MenuOption>
            <MenuOption onSelect={onDeletePress}>
              <Text style={styles.menuText}>Delete</Text>
            </MenuOption>
          </MenuOptions>
        </Menu>
      </View>
      {data && <View style={styles.container}>
        <View style={styles.textContainer}><Text style={styles.labelText}>Service name: </Text><Text style={styles.text}>{data.name}</Text></View>
        <View style={styles.textContainer}><Text style={styles.labelText}>Price: </Text><Text style={styles.text}>{data.price.toLocaleString('vi-VN')}</Text></View>
        <View style={styles.textContainer}><Text style={styles.labelText}>Creator: </Text><Text style={styles.text}>{data.createdBy}</Text></View>
        <View style={styles.textContainer}><Text style={styles.labelText}>Time: </Text><Text style={styles.text}>{data.createdAt}</Text></View>
        <View style={styles.textContainer}><Text style={styles.labelText}>Final update: </Text><Text style={styles.text}>{data.updatedAt}</Text></View>
      </View>  }
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  menuText: {
    fontSize: 16,
    padding: 10,
  },
  pinkBack: {
    backgroundColor: "#ef506b",
  },
  labelText: {
    fontWeight: "bold", 
    fontSize: 20
  },
  text: {
    fontSize: 20
  },
  textContainer: {
    flexDirection: "row",
    fontSize: 24,
    flexWrap:"wrap"
  },
  header: {
    fontSize: 40,
    fontWeight: "bold",
    color: "white",
  },
  container: {
    marginLeft: 20,
    marginTop: 20,
    flex: 1,
    justifyContent: "flex-start"
  },
  
})