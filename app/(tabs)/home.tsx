import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/card";
import axios from "axios";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

export type ProductProps = {
  id: number;
  name: string;
  image: string;
  description: string;
  price: number;
};

export default function Index() {
  const [products, setProducts] = useState<ProductProps[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await axios.get(
        "http://192.168.43.203:8000/api/products",
      );
      setProducts(data);
    };
    fetchData();
  }, []);

  return (
    <View style={{ flex: 1, height: '100%' }}>
      <ScrollView style={{ flex: 1 }}
      contentContainerStyle={{ flexGrow: 1 }}>
        <View className="gap-4">

          {products.map((product) => (
            <Card key={product.id} style={{overflow: 'hidden', borderRadius: 12, marginHorizontal: 20, boxShadow: '0 4px 6px rgba(0, 0, 0, 0.2)', marginVertical: 15}}>
              <CardContent >
                <Image
                    source={{ uri: `http://192.168.43.203:8000/storage/${product.image}` }}
                    style={{ width: '100%', height: 160 }}
                    className="h-40 w-full"
                    resizeMode="cover"
                />
              </CardContent>
              <CardContent style={{overflow: 'hidden', margin:10}}>
                <CardTitle style={{marginBottom:5, fontSize: 18, fontWeight:'bold'}}>{product.name}</CardTitle>
                <CardDescription style={{marginBottom:10}}>
                  {product.description.length > 120 
                    ? `${product.description.substring(0, 120)}...` 
                    : product.description}
                </CardDescription>
                <CardDescription style={{marginBottom:10}}>
                  ${product.price}
                </CardDescription>
                
                <TouchableOpacity
                  onPress={() => router.navigate({
                    pathname: "/product/[id]",
                    params: { id: product.id },
                  })}
                  style={{
                    flexDirection: 'row',
                    backgroundColor: '#007AFF',
                    paddingVertical: 12,
                    paddingHorizontal: 24,
                    borderRadius: 8,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: 10,
                    gap:5
                  }}
                >
                <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>
                  See More
                </Text>
                </TouchableOpacity>
              </CardContent>
            </Card>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
