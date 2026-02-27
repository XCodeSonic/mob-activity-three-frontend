import { Stack } from "expo-router";
import React from "react";

export default function Rootlayout() {
  return <Stack>
        <Stack.Screen name="product/[id]" 
          options={{
            title: 'Product Details'
        }}/>
        <Stack.Screen name="(tabs)" 
          options={{
            // headerShown: false
            title: 'Home'
        }}/>
        </Stack>;
}
