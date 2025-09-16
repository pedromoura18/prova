import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#7A4A9E",
    padding: 24,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginTop: 45,
  },
  subtitulo: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 20,
  },
  form: {
    flexDirection: "row",
    alignItems:"center",
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 5,
    padding: 12,
    fontSize: 16,
    marginRight: 8,
  },
   button: {
    backgroundColor: "#31C667",
    width: 51, 
    height: 51,
    borderRadius: 6,
    alignItems:"center",
    justifyContent: "center"
  },
  buttonIcone:{
    width: 24,
    height: 24,
    resizeMode: "contain",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 12,
  },
  taskItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  taskText: {
    flex: 1,
    fontSize: 16,
    color: "#000",
  },
  deletaButton: {
    width: 30,
    height: 30,
    marginLeft: 8,
    padding: 8,
    justifyContent:"center",
    backgroundColor: "#E23C44",
    borderRadius: 6,
  },
  deletaIcon: {
    color: "#fff",
    width: 24,
    height:24,
  },
  emptyText: {
    color: "#fff",
    textAlign: "center",
    marginTop: 20,
    fontSize: 14,
  },
});

export default styles;
