import { Text, TextProps, View, ViewProps } from "react-native";

const Card = ({ ...props }: ViewProps) => {
  return <View className="bg-white p-2 rounded-md shadow-md" {...props} />;
};

const CardTitle = ({ ...props }: TextProps) => {
  return <Text className="text-blue-500 font-semibold text-xl" {...props} />;
};

const CardDescription = ({ ...props }: TextProps) => {
  return <Text {...props} />;
};

const CardContent = ({ ...props }: ViewProps) => {
  return <View {...props} />;
};

export { Card, CardContent, CardDescription, CardTitle };

