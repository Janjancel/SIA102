import React from "react";
import { Text, View, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function Index() {
  return (
    <View style={styles.main}>
      <View style={styles.cont1}>
        
        <View style={styles.formGroup}>
          <Text style={styles.label}>Last Name:</Text>
          <TextInput placeholder="Enter last name" style={styles.input} />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>First Name:</Text>
          <TextInput placeholder="Enter first name" style={styles.input} />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Year & Section:</Text>
          <TextInput placeholder="Enter year & section" style={styles.input} />
        </View>

        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.submit}>
            <Text style={styles.btnText}>Present</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancel}>
            <Text style={styles.btnText}>Absent</Text>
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
    padding: 20,
  },

  cont1: {
    width: "90%",  // ✅ make it responsive
    padding: 20,
    backgroundColor: "white",
    borderRadius: 10,
    elevation: 5,
  },

  formGroup: {
    marginBottom: 15,
  },

  label: {
    marginBottom: 5,
    fontWeight: "600",
    fontSize: 16,
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    fontSize: 15,
  },

  btnRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  submit: {
    backgroundColor: "#4CAF50",
    padding: 12,
    borderRadius: 5,
    width: "48%",
    alignItems: "center",
  },

  cancel: {
    backgroundColor: "#f44336",
    padding: 12,
    borderRadius: 5,
    width: "48%",
    alignItems: "center",
  },

  btnText: {
    color: "white",
    fontWeight: "600",
  },
});
