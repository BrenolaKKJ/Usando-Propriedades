import { View } from "react-native";
import CardUser from "../../components/CardUser";

export default function Home() {
  return (
    <View
      style={{
        flex:1,
        justifyContent:"center",
        alignItems:"center"
      }}
    >

      <CardUser
        name="João"
        age={18}
      />

      <CardUser
        name="Maria"
        age={20}
      />

      <CardUser
        name="Pedro"
        age={17}
      />

    </View>
  );
}