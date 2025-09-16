import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, FlatList, Alert } from "react-native";
import styles from "./styles";
import { Image } from "react-native";

type Task = {
  id: string;
  name: string;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");

  function handleAddTask() {
    if (!newTask.trim()) return;

    const data: Task = {
      id: String(Date.now()),
      name: newTask,
    };

    setTasks((prev) => [...prev, data]);
    setNewTask("");
  }

  function handleRemoveTask(id: string, name: string) {
    Alert.alert("Remover", `Deseja remover a tarefa ${name}?`, [
      { text: "Não", style: "cancel" },
      {
        text: "Sim",
        onPress: () =>
          setTasks((prev) => prev.filter((task) => task.id !== id)),
      },
    ]);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Tarefas</Text>
      <Text style={styles.subtitulo}>Adicione suas atividades à lista de tarefas</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Descrição da tarefa"
          value={newTask}
          onChangeText={setNewTask}
        />
        <TouchableOpacity style={styles.button} onPress={handleAddTask}>
          <Image source={require("../../../assets/add.png")}
          style={styles.buttonIcone}/>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Tarefas Pendentes</Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskItem}>
            <Text style={styles.taskText}>{item.name}</Text>
            <TouchableOpacity
              style={styles.deletaButton}
              onPress={() => handleRemoveTask(item.id, item.name)}
            >
              <Image source={require("../../../assets/delete.png")}
               style={styles.deletaButton}/>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={() => (
          <Text style={styles.emptyText}>
            Realizou todas as tarefas? Adicione tarefas à sua lista de pendências.
          </Text>
        )}
      />
    </View>
  );
}
