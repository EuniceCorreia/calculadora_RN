import React, { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Button, TextInput, IconButton } from 'react-native-paper';

export default function App() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');

  const handlePress = (value) => {
    setInput(input + value);
  };

  const handleClear = () => {
    setInput('');
    setResult('');
  };

  const handleCalculate = () => {
    try {
      setResult(eval(input).toString());
    } catch (error) {
      setResult('Erro');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        label="Resultado"
        value={result}
        style={styles.resultDisplay}
        editable={false}
        mode="outlined"
        textColor="#4caf50"
        outlineColor="#4caf50"
        activeOutlineColor="#388e3c"
      />
      <TextInput
        label="Entrada"
        value={input}
        style={styles.inputDisplay}
        onChangeText={setInput}
        mode="outlined"
      />
      <View style={styles.buttonRow}>
        <Button mode="contained" onPress={() => handlePress('7')} style={styles.button} labelStyle={styles.buttonLabel}>7</Button>
        <Button mode="contained" onPress={() => handlePress('8')} style={styles.button} labelStyle={styles.buttonLabel}>8</Button>
        <Button mode="contained" onPress={() => handlePress('9')} style={styles.button} labelStyle={styles.buttonLabel}>9</Button>
        <Button mode="contained" onPress={() => handlePress('/')} style={[styles.button, styles.operatorButton]} labelStyle={styles.buttonLabel}>/</Button>
      </View>
      <View style={styles.buttonRow}>
        <Button mode="contained" onPress={() => handlePress('4')} style={styles.button} labelStyle={styles.buttonLabel}>4</Button>
        <Button mode="contained" onPress={() => handlePress('5')} style={styles.button} labelStyle={styles.buttonLabel}>5</Button>
        <Button mode="contained" onPress={() => handlePress('6')} style={styles.button} labelStyle={styles.buttonLabel}>6</Button>
        <Button mode="contained" onPress={() => handlePress('*')} style={[styles.button, styles.operatorButton]} labelStyle={styles.buttonLabel}>*</Button>
      </View>
      <View style={styles.buttonRow}>
        <Button mode="contained" onPress={() => handlePress('1')} style={styles.button} labelStyle={styles.buttonLabel}>1</Button>
        <Button mode="contained" onPress={() => handlePress('2')} style={styles.button} labelStyle={styles.buttonLabel}>2</Button>
        <Button mode="contained" onPress={() => handlePress('3')} style={styles.button} labelStyle={styles.buttonLabel}>3</Button>
        <Button mode="contained" onPress={() => handlePress('-')} style={[styles.button, styles.operatorButton]} labelStyle={styles.buttonLabel}>-</Button>
      </View>
      <View style={styles.buttonRow}>
        <Button mode="contained" onPress={() => handlePress('0')} style={styles.button} labelStyle={styles.buttonLabel}>0</Button>
        <Button mode="contained" onPress={() => handlePress('.')} style={styles.button} labelStyle={styles.buttonLabel}>.</Button>
        <Button mode="contained" onPress={handleCalculate} style={[styles.button, styles.equalsButton]} labelStyle={styles.buttonLabel}>=</Button>
        <Button mode="contained" onPress={() => handlePress('+')} style={[styles.button, styles.operatorButton]} labelStyle={styles.buttonLabel}>+</Button>
      </View>
      <IconButton
        icon="delete"
        size={35}
        onPress={handleClear}
        style={styles.clearButton}
        iconColor="#e53935"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  resultDisplay: {
    width: '100%',
    marginBottom: 10,
    fontSize: 30,
    height: 60,
  },
  inputDisplay: {
    width: '100%',
    marginBottom: 20,
    fontSize: 24,
    height: 60,
  },
  buttonRow: {
    flexDirection: 'row',
    marginBottom: 15,
    justifyContent: 'space-between',
    width: '100%',
  },
  button: {
    flex: 1,
    marginHorizontal: 5,
    borderRadius: 10,
    height: 70,
    justifyContent: 'center',
  },
  buttonLabel: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  operatorButton: {
    backgroundColor: '#ff9800',
  },
  equalsButton: {
    backgroundColor: '#4caf50',
  },
  clearButton: {
    position: 'absolute',
    top: 30,
    right: 30,
    backgroundColor: '#fff',
    borderRadius: 50,
    elevation: 3,
  },
});
