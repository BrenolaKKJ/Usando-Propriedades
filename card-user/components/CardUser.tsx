import { View, Text } from "react-native";

type CardUserProps = {
  name: string;
  age: number;
};

export default function CardUser({ name, age }: CardUserProps) {
  return (
    <View
      style={{
        borderWidth: 1,
        borderColor: "white",
        padding: 15,
        margin: 10,
        borderRadius: 10,
        width: "80%"
      }}
    >
      <Text
        style={{
          color: "white",
          fontSize: 18
        }}
      >
        Nome: {name}
      </Text>

      <Text
        style={{
          color: "white",
          fontSize: 18
        }}
      >
        Idade: {age}
      </Text>
    </View>
  );
}