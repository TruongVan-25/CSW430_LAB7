import {View, FlatList, Alert} from 'react-native';
import {Text, IconButton, Icon} from 'react-native-paper';
import {Menu, MenuOption, MenuOptions, MenuTrigger} from 'react-native-popup-menu';
import AsyncStorage from '@react-native-async-storage/async-storage'
import {useState, useCallback} from 'react';
import  axios  from 'axios';
import { useFocusEffect } from '@react-navigation/native';

const TransactionItem = ({item}) => {
    return (
        <View style={{padding: 15, borderWidth:0.5, borderRadius:20, marginBottom: 10}}>
            <Text style={{fontWeight:'bold'}}>{item.id} - {item.createdAt}</Text>
            <View style={{flexDirection:"row", justifyContent:"space-between"}}>   
                <View style={{width:200}}>
                    {item.services.map((s)=> <Text>- {s.name}</Text>)}
                </View>
                <View style={{justifyContent:'center', alignItems:'center'}}>
                    <Text style={{color: "#ef506b", fontWeight:"bold"}}>{item.price.toLocaleString('vi-VN')} đ</Text>
                </View>
            </View>
        </View>
    )
}
export const CustomerDetail = ({navigation, route}) => {
    const {id} = route.params;
    const [data, setData] = useState("")
    const getCus = async() =>{
        try {
            const response = await axios.get(`https://kami-backend-5rs0.onrender.com/Customers/${id}`);
            setData(response.data);
            console.log(response);
        } catch (err){
            console.log('Err: ', err);
            Alert.alert("Error while fetching data.")
        }
    }

    const deleteCustomer = async() =>{
        try {
            const token = await AsyncStorage.getItem("token");
            await axios.delete(`https://kami-backend-5rs0.onrender.com/Customers/${id}`,
                {headers: {Authorization: `Bearer ${token}`}}
            );
            Alert.alert("Delete successfully","",
                [
                    {text: 'OK', onPress: () => navigation.goBack()}
                ]
            );
        } catch (err) {
            console.log('Err: ', err);
            Alert.alert("Error while deleting.")
        }
    }

    const totalSpent = (data.transactions || [])
    .filter(t => t.status !== 'cancelled')   
    .reduce((sum, t) => sum + t.price, 0);

    
    const handleDelete = () => {
        Alert.alert(
            "Warning",
            "Are you sure to delete this customer? It can not be returned.",
        [
            {text: "CANCEL", style: 'cancel'},
            {text: "Delete", style:"destructive", onPress:()=> deleteCustomer()}
        ])
    }
    useFocusEffect(
        useCallback(()=>{
            getCus();
        }, [id])
    );
    return (
        <View style={{flex: 1}}>
            <View style={{width:'100%', paddingTop: 50,flexDirection:'row', alignItems:'center', marginBottom: 20, backgroundColor: "#ef506b", justifyContent:'space-between', paddingHorizontal:20}}>
                <View style={{flexDirection:'row', alignItems:'center'}}>
                    <IconButton icon="arrow-left" iconColor='white' size={30} onPress={()=> navigation.goBack()}/>
                    <Text style={{color:"white", fontSize: 30, fontWeight:"bold"}}>Customer detail</Text>
                </View>
                <Menu>
                    <MenuTrigger>
                        <IconButton icon='dots-vertical' iconColor='white' size={24}/>
                    </MenuTrigger>
                    <MenuOptions>
                            <MenuOption onSelect={()=>navigation.navigate('EditCustomer', {id: data._id})}>
                                <View style={{flexDirection:"row",  alignContent:"center"}}>
                                    <Icon source="pencil" size={14}/>
                                    <Text style={{color: "#ef506b", fontWeight:"bold"}}>Edit</Text>
                                </View>
                            </MenuOption>
                            <MenuOption onSelect={()=>handleDelete()}>
                                <View style={{flexDirection:"row",  alignContent:"center"}}>
                                    <Icon source="trash-can-outline" size={14}/>
                                    <Text style={{color: "#ef506b", fontWeight:"bold"}}>Delete</Text>
                                </View>
                            </MenuOption>
                        </MenuOptions>
                </Menu>
            </View>
            <View style={{flex:1}}>
                <View style={{padding: 15, marginHorizontal:15, marginBottom:20, backgroundColor:"white", borderRadius: 20}}>
                    <Text style={{color: "#ef506b", fontWeight:'bold', marginBottom: 10}}>General information</Text>
                    <View style={{flexDirection: 'row'}}>
                        <Text style={{fontWeight:'bold'}}>Name: </Text>
                        <Text>{data.name}</Text>
                    </View>
                    <View style={{flexDirection: 'row'}}>
                        <Text style={{fontWeight:'bold'}}>Phone: </Text>
                        <Text>{data.phone}</Text>
                    </View>
                    <View style={{flexDirection: 'row'}}>
                        <Text style={{fontWeight:'bold'}}>Total spent: </Text>
                        <Text>{totalSpent.toLocaleString('vi-VN')}đ</Text>
                    </View>
                    <View style={{flexDirection: 'row'}}>
                        <Text style={{fontWeight:'bold'}}>Time: </Text>
                        <Text>{data.createdAt}</Text>
                    </View>
                    <View style={{flexDirection: 'row'}}>
                        <Text style={{fontWeight:'bold'}}>Last update: </Text>
                        <Text>{data.updatedAt}</Text>
                    </View>
                </View>
                <View style={{flex:1,marginHorizontal:15 ,padding: 15, backgroundColor:"white", borderRadius: 20}}>
                    <Text style={{color: "#ef506b", fontWeight:'bold', marginBottom: 10}}>Transaction history</Text>
                    <FlatList 
                        style={{flex:1}}
                        data={data.transactions}
                        renderItem={({item}) => <TransactionItem item={item} />}
                        keyExtractor={item => item.id}
                    />
                </View>
            </View>
        </View>
    )
}