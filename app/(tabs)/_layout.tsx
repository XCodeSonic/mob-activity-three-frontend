import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
  return (
    <Tabs >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          headerShown: false,
          tabBarIcon: () => <FontAwesome size={28} color={'#0096FF'} name="newspaper-o" />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          headerShown: false,
          tabBarIcon: () => <FontAwesome color={'#0096FF'} size={28} name="user-o" />,
        }}
      />
     
    </Tabs>
  );
}
