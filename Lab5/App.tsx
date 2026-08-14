import 'react-native-gesture-handler';
import { StyleSheet, View, ActivityIndicator} from 'react-native';
import { GestureHandlerRootView} from "react-native-gesture-handler";
import {PaperProvider } from 'react-native-paper';
import { useState, useEffect } from 'react';
import {Login} from './components/Login'
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import {MenuProvider} from 'react-native-popup-menu';
import {MainTab} from './components/MainTab';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {AddCustomer} from './components/Customer/AddCustomer'
import { AddService } from './components/Service/AddService';
import { EditService } from './components/Service/EditService';
import { ServiceDetail } from './components/Service/ServiceDetail';
import {TransactionDetail} from './components/Transaction/TransactionDetail'
import {CustomerDetail} from './components/Customer/CustomerDetail'
import {EditCustomer} from './components/Customer/EditCustomer'
import {AddTransaction} from './components/Transaction/AddTransaction'

const Stack = createStackNavigator();

export default function App() {
  const [initialRoute, setInitialRoute] = useState(null);
  useEffect(()=>{
    const check = async() => {
      const token = await AsyncStorage.getItem("token");
      console.log("Token:", token);
      if (token){
        setInitialRoute("MainTab");
      }
      else setInitialRoute('Login')
    };
    check();
  }, []);
  
  
  if (initialRoute==null){
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#ef506b" />
      </View>
    )
  } 
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <PaperProvider>
          <MenuProvider>         
            <NavigationContainer>
              <Stack.Navigator
                initialRouteName={initialRoute}
                screenOptions={{ headerShown: false }}
              >
                <Stack.Screen name="Login" component={Login} />
                <Stack.Screen name="MainTab" component={MainTab} />
                <Stack.Screen name="AddCustomer" component={AddCustomer} />
                <Stack.Screen name="AddService" component={AddService} />
                <Stack.Screen name="AddTransaction" component={AddTransaction}/>
                <Stack.Screen name="EditService" component={EditService} />
                <Stack.Screen name="ServiceDetail" component={ServiceDetail} />
                <Stack.Screen name="TransactionDetail" component={TransactionDetail} />
                <Stack.Screen name="CustomerDetail" component={CustomerDetail} />
                <Stack.Screen name="EditCustomer" component={EditCustomer}/>
              </Stack.Navigator>
            </NavigationContainer>
          </MenuProvider>
        </PaperProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#ecf0f1',
    alignItems: "center",
    padding: 8,
  },

});
