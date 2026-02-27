import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/card";
import axios from "axios";
import { useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import { Image } from "react-native";

export type ProductProps = {
  id: number;
  name: string;
  image: string;
  description: string;
  price: number;
};

export default function Product() {
  const { id } = useLocalSearchParams();
  const [product, setProduct] = useState<ProductProps>();

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await axios.get(
        `http://192.168.43.203:8000/api/products/${id}`,
      );
      setProduct(data);
    };
    fetchData();
  }, []);

  return (
    <Card  >
      <CardContent >
        <Image
            source={{ uri: `http://192.168.43.203:8000/storage/${product?.image}` }}
            style={{ width: '100%', height: 160 }}
            resizeMode="cover"
        />
        </CardContent>
        <CardContent style={{padding:10}}>
        <CardTitle style={{fontSize: 18, fontWeight: 'bold', marginBottom: 5}} >{product?.name}</CardTitle>
        <CardDescription style={{marginBottom:10}}>{product?.description}</CardDescription>
        <CardDescription style={{marginBottom:10}}>
                  ${product?.price}
        </CardDescription>
      </CardContent>
    </Card>
  );
}
