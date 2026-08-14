import {View, ScrollView, Alert, TouchableOpacity} from "react-native";
import {Text, IconButton, Button} from 'react-native-paper';
import { Dropdown } from "react-native-element-dropdown";
import {useState, useCallback} from 'react';
import { useFocusEffect } from "@react-navigation/native";
import axios from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';
import BouncyCheckbox from 'react-native-bouncy-checkbox';

export const AddTransaction = ({navigation}) => {
    const [customer, setCustomer] = useState([]);
    const [services, setServices] = useState([]);
    const [users, setUsers] = useState([]);
    const [selectCustomer, setSelectedCustomer]  = useState("");
    const [selected, setSelected] = useState({});

    const getCustomers = async() => {
        try {
            const response1 = await axios.get(`https://kami-backend-5rs0.onrender.com/customers`);
            setCustomer(response1.data);
        }catch (err){
            console.log("Err: ", err);
            Alert.alert("Error while fetching customers.")
        }
    }
    const getServices = async() => {
        try {
            const response1 = await axios.get(`https://kami-backend-5rs0.onrender.com/services`);
            setServices(response1.data);
        }catch (err){
            console.log("Err: ", err);
            Alert.alert("Error while fetching customers.")
        }
    }
    const getUsers = async() => {
        try {
            const response1 = await axios.get(`https://kami-backend-5rs0.onrender.com/users`);
            setUsers(response1.data);
        }catch (err){
            console.log("Err: ", err);
            Alert.alert("Error while fetching customers.")
        }
    }

    const updateSelected = (id, patch) => {
        setSelected(prev => ({
            ...prev,
            [id]: { checked: false, quantity: 1, userId: '', ...prev[id], ...patch }
        }));
    };

    useFocusEffect(
        useCallback(()=>{
            getCustomers();
            getServices();
            getUsers();
        }, [])
    );

    const total = services
        .filter(s => selected[s._id]?.checked)
        .reduce((sum, s) => sum + s.price * (selected[s._id].quantity || 1), 0);

    const submit = async () => {
        if (!selectCustomer) return Alert.alert("You must choose a customer.");
        const chosen = Object.entries(selected).filter(([, v]) => v.checked);
        if (chosen.length === 0) return Alert.alert("You must choose at least 1 service.");
        if (chosen.some(([, v]) => !v.userId)) return Alert.alert("You must choose an executor for each service.");

        try {
            const token = await AsyncStorage.getItem("token");
            await axios.post("https://kami-backend-5rs0.onrender.com/transactions", {
            customerId: selectCustomer,
            services: chosen.map(([id, v]) => ({ _id: id, quantity: v.quantity, userID: v.userId })),
                }, { headers: { Authorization: `Bearer ${token}` } });
            Alert.alert("Add transaction successfully.");
            navigation.goBack();
        } catch (err) {
            console.log("Err: ", err?.response?.data ?? err);
            Alert.alert(err?.response?.data?.errors?.[0]?.msg || "Error while adding transaction.");
        }
        };


    return (
        <ScrollView>
            <View style={{paddingTop: 50, flexDirection: "row", backgroundColor: "#ef506b"}}>
                <IconButton icon="arrow-left" iconColor="white" size={30} onPress={()=> navigation.goBack()}/>
                <Text style={{color:"white", fontSize: 30, fontWeight: "bold"}}>Add transaction</Text>
            </View>
            <View style={{padding: 15}}>
                <Text style={{color:"black", fontWeight:"bold"}}>Customer *</Text>
                <Dropdown
                    placeholder="Select customer"
                    data={customer.map(c => ({label: c.name, value: c._id}))}
                    labelField="label"
                    valueField="value"
                    value={selectCustomer}
                    onChange={item => setSelectedCustomer(item.value)}
                />
            </View>

            <View style={{padding: 15}}>
                {services.map(s => (
                    <View key={s._id} style={{marginBottom: 15}}>
                        <View style={{marginBottom: 15}}>
                            <BouncyCheckbox isChecked={selected[s._id]?.checked} onPress={(checked) => updateSelected(s._id, {checked})}/>    
                            <Text style={{color:"gray"}}>{s.name} - {s.price.toLocaleString('vi-VN')}đ</Text>
                        </View>
                        {selected[s._id]?.checked && (
                        (
                            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                                <View style={{flexDirection: 'row', justifyContent: 'space-between', width: 150, marginBottom: 20}}>
                                    <TouchableOpacity style={{padding: 5, borderWidth:1, width: 30, justifyContent: 'center', alignItems: 'center', alignContent: 'center'}} 
                                        onPress={() => updateSelected(s._id, {quantity: Math.max(1, (selected[s._id]?.quantity ?? 1) - 1)})}>
                                            <Text style={{color: "black", fontSize: 30}}>-</Text></TouchableOpacity>
                                    <View  style={{padding: 5, width: 30, justifyContent: 'center', alignItems: 'center', alignContent: 'center'}} ><Text style={{color: "black", fontSize:30}}>{selected[s._id]?.quantity ?? 1}</Text></View>
                                    <TouchableOpacity style={{padding: 15, borderWidth:1}}
                                        onPress={() => updateSelected(s._id, {quantity: (selected[s._id]?.quantity ?? 1) + 1})}>
                                             <Text style={{color: "black", fontSize:30}}>+</Text></TouchableOpacity>
                                </View>
                                <View style={{borderWidth: 0.3, borderRadius:20, width: 200, height:30, padding: 5}}>
                                    <Dropdown
                                        placeholder="Executor"
                                        labelField="label"
                                        valueField="value"
                                        data={users.map(u => ({label:u.name, value:u._id}))}
                                        value={selected[s._id]?.userId}
                                        onChange={item => updateSelected(s._id, {userId: item.value})}
                                        />
                                </View>
                            </View>
                        )
                        )}
                    </View>
                ))}
            </View>

            <View style={{padding: 15}}>
                <Button mode="contained" buttonColor="#ef506b" onPress={submit}>See summary: ({total.toLocaleString('vi-VN')} đ)</Button>
            </View>
        </ScrollView>
    )
}