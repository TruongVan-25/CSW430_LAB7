import {View, ScrollView, TouchableOpacity, Alert} from 'react-native';
import { TextInput, Text, Button, IconButton } from 'react-native-paper';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useState, useCallback} from 'react';
import {useFocusEffect} from '@react-navigation/native'

export const EditCustomer = ({navigation, route}) => {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const {id} = route.params;
    const getCus = async() =>{
        try {
            const response = await axios.get(`https://kami-backend-5rs0.onrender.com/Customers/${id}`);
            setName(response.data.name);
            setPhone(response.data.phone);
        } catch (err) {
            console.log("Err: ", err);
            Alert.alert("Error while fetching data.")
        }
    }
    useFocusEffect(
        useCallback(()=>{
            getCus();
        }, [id])
    );

    const handleChange = async() => {

        try{
            const token = await AsyncStorage.getItem("token");
            await axios.put(`https://kami-backend-5rs0.onrender.com/Customers/${id}`,
                {name, phone},
                {headers: {Authorization: `Bearer ${token}`}}
            );
            Alert.alert("","Edit successfully", [{text:"Ok", onPress: ()=> navigation.goBack()}]);
        } catch (err){
            console.log("Err: ", err);
            Alert.alert("Error while editing data.", err)
        }
    }
    return (
        <View style={{flex:1}}>
            <View style={{paddingTop:50, paddingBottom: 20,flexDirection:'row' ,backgroundColor:"#ef506b"}}>
                <IconButton icon="arrow-left" iconColor='white' size={24} onPress={()=> navigation.goBack()}/>
                <Text style={{color:"white", fontSize: 30}}>Edit customer</Text>
            </View>
            <View style={{marginTop: 20, justifyContent:'center', alignItems: 'center'}}>
                <View style={{marginHorizontal: 20, marginBottom: 20}}>
                    <Text style={{fontWeight:"bold"}}>Customer name *</Text>
                    <TextInput
                        style={{ width: 350, marginTop: 10}}
                        value={name}
                        onChangeText={(name)=> setName(name)}
                    /> 
                </View>
                <View style={{marginHorizontal: 20, marginBottom: 40}}>
                    <Text style={{fontWeight:"bold"}}>Phone *</Text>
                    <TextInput
                        style={{width: 350, marginTop: 10}}
                        value={phone}
                        onChangeText={(phone)=> setPhone(phone)}
                    />
                </View>
                <Button 
                    style={{width: 350}}
                    mode="contained"
                    textColor='white'
                    buttonColor="#ef506b"
                    onPress={()=>handleChange()}
                >Update</Button>
            </View>
        </View>
    )
}
