import { useState } from "react";
import { BottomNavigation, Text } from "react-native-paper";
import { Home} from "./Service/Home";
import { Setting } from "./Setting";
import { Customer } from "./Customer/Customer";
import {Transaction} from "./Transaction/Transaction"
export const MainTab = () => {
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'home', title: 'Home', focusedIcon: 'home' },
    { key: 'transaction', title: 'Transaction', focusedIcon: 'cash' },
    { key: 'customer', title: 'Customer', focusedIcon: 'account-group' },
    { key: 'setting', title: 'Setting', focusedIcon: 'cog' },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    home: Home,
    transaction: Transaction,
    customer: Customer,
    setting: Setting,
  });

  return (
    <BottomNavigation
      navigationState={{ index, routes }}
      onIndexChange={setIndex}
      renderScene={renderScene}
      activeColor="#ef506b"
    />
  );
};