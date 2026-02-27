import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/card";
import axios from "axios";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Button, Image, ScrollView, View } from "react-native";

export type NewsProps = {
  id: number;
  title: string;
  image: string;
  description: string;
  date: number;
};

export default function Index() {
  const [products, setProducts] = useState<ProductProps[]>([]);
  const [product, setProduct] = useState<ProductProps>();

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await axios.get(
        "https://dummyjson.com/c/8027-89f1-458f-a333",
      );
      // const getProduct = data.find((item: { id: number }) => item.id === 4);
      // setProduct(getProduct);
      setProducts(data);
    };
    fetchData();
  }, []);

  return (
    <View className="flex-1">
      <ScrollView>
        <View className="gap-4">
          {/* <Card>
            <CardTitle>{product?.name}</CardTitle>
            <CardContent>
              <Image
                source={{ uri: product?.image }}
                className="h-20"
                resizeMode="contain"
              />
              <CardDescription>{product?.description}</CardDescription>
              <CardDescription>{product?.price}</CardDescription>
            </CardContent>
          </Card> */}
          {products.map((product) => (
            <Card key={product.id}>
              <CardTitle>{product.name}</CardTitle>
              <CardContent>
                <Image
                  source={{ uri: product.image }}
                  className="h-20"
                  resizeMode="contain"
                />
                <CardDescription>{product.description}</CardDescription>
                <CardDescription>{product.price}</CardDescription>
                <Button
                  title="View"
                  onPress={() =>
                    router.navigate({
                      pathname: "/product",
                      params: { id: product.id },
                    })
                  }
                />
              </CardContent>
            </Card>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
