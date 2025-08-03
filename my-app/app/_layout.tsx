import React from "react";
import { Text, View, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View
      style={styles.main}
    >
      <View
        style={styles.cont1}
      >
        <View style={styles.flex}>
          <Text style={styles.label}>Label 1:</Text>
          <TextInput
            placeholder="Enter something"
            style={styles.input}
          />
        </View>

        <View style={styles.flex}>
          <Text style={styles.label}>Label 2:</Text>
          <TextInput
            placeholder="Enter something"
            style={styles.input}
          />
        </View>

        <View style={styles.flex}>
          <Text style={styles.label}>Label 3:</Text>
          <TextInput
            placeholder="Enter something"
            style={styles.input}
          />
        </View>

        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <TouchableOpacity
            style={styles.submit}
          >
            <Text style={{ color: "white" }}>Submit</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cancel}
          >
            <Text style={{ color: "white" }}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
  },
  
  cont1: {
    width: "50%",
    padding: 20,
    backgroundColor: "white",
    borderRadius: 10,
    elevation: 5,
  },

  flex: {
    flexDirection: "row",
  },

  label: {
    alignContent: "center",
    paddingRight: 10,
  },

  input: {
    width: "90%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },

  submit: {
    backgroundColor: "#4CAF50",
    padding: 10,
    borderRadius: 5,
    width: "48%",
    alignItems: "center",
  },

  cancel: {
    backgroundColor: "#f44336",
    padding: 10,
    borderRadius: 5,
    width: "48%",
    alignItems: "center",
  }

})