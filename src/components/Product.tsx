import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import styles from "../screens/Home/styles";

type Props = {
  data: {
    id: string;
    name: string;
  };
  onRemove: () => void;
};

export default function Product({ data, onRemove }: Props) {
  return (
    <View style={styles.taskItem}>
      <Text style={styles.taskText}>{data.name}</Text>
      <TouchableOpacity onPress={onRemove}>
        <Image
          source={require("../../assets/delete.png")}
          style={styles.deletaButton}
        />
      </TouchableOpacity>
    </View>
  );
}
