import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const Calculadora = () => {
  const [display, setDisplay] = useState("0");
  const [expressao, setExpressao] = useState("");
  const [valorAnterior, setValorAnterior] = useState(null);
  const [operador, setOperador] = useState(null);

  const clearAll = () => {
    setDisplay("0");
    setValorAnterior(null);
    setOperador(null);
  };

  const calcular = () => {
    if (!operador || valorAnterior === null) return;

    const atual = parseFloat(display); //valor em decimal
    let resultado = 0;

    // verifica qual operação vai ser realizada
    if (operador === "+") resultado = valorAnterior + atual;
    else if (operador === "-") resultado = valorAnterior - atual;
    else if (operador === "*") resultado = valorAnterior * atual;
    // se o cálculo for n dividido por  0 = não é possível resolver (retorna erro)
    else if (operador === "/") {
      if (atual === 0) {
        setDisplay("Erro");
        return;
      }
      resultado = valorAnterior / atual;
    }

    setDisplay(resultado.toString());
    setExpressao("") // limpa expressão depois de calcular
    setValorAnterior(null);
    // resetar
    setOperador(null);
  };

  // handleButton -> acionado quando o user clicar em um botão
  const handleButton = (valor) => {
    // C -> limpa o display e qualquer cálculo
    if (valor === "C") {
      clearAll();
      return;
    }

    // = -> faz a função calcular
    if (valor === "=") {
      calcular();
      return;
    }

    if (["+", "-", "*", "/"].includes(valor)) {
      // guarda o número digitado como setValorAnterior
      setValorAnterior(parseFloat(display));
      //guarda a operação selecionada
      setOperador(valor);
      setExpressao(display + " " + valor + " "); // adiciona o operador a expressão
      setDisplay("0");
      return;
    }

    // . -> para números com vírgula (decimais)
    if (valor === ".") {
      if (!display.includes(".")) {
        setDisplay(display + ".");
        setExpressao((prev) => prev + ".");
      }
      return;
    }

    // números
    setDisplay((prev) => (prev === "0" ? valor : prev + valor));
    setExpressao((prev) => prev + valor);
  };

  const Botao = ({ valor }) => (
    <TouchableOpacity style={styles.botao} onPress={() => handleButton(valor)}>
      <Text style={styles.textoBotao}>{valor}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Display */}
      <View style={styles.display}>
        <Text style={styles.textoExpressao}>{expressao}</Text>
        <Text style={styles.textoDisplay}>{display}</Text>
      </View>

      {/* Linha 1 */}
      <View style={styles.linha}>
        <Botao valor="C" />
        <Botao valor="/" />
      </View>

      {/* Linha 2 */}
      <View style={styles.linha}>
        <Botao valor="7" />
        <Botao valor="8" />
        <Botao valor="9" />
        <Botao valor="*" />
      </View>

      {/* Linha 3 */}
      <View style={styles.linha}>
        <Botao valor="4" />
        <Botao valor="5" />
        <Botao valor="6" />
        <Botao valor="-" />
      </View>

      {/* Linha 4 */}
      <View style={styles.linha}>
        <Botao valor="1" />
        <Botao valor="2" />
        <Botao valor="3" />
        <Botao valor="+" />
      </View>

      {/* Linha 5 */}
      <View style={styles.linha}>
        <Botao valor="0" />
        <Botao valor="." />
        <Botao valor="=" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    flex: 1,
    justifyContent: "center",
    backgroundColor: '#f0f0f0',
  },
  display: {
    backgroundColor: "#ccc",
    padding: 20,
    marginBottom: 20,
    alignItems: "flex-end",
    borderRadius: 20,
  },
  textoExpressao: {
    fontSize: 20,
    color: '#aaa',
  },
  textoDisplay: {
    fontSize: 40,
    color: "#000",
  },
  linha: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 15,
  },
  botao: {
    backgroundColor: "#ddd",
    padding: 20,
    minWidth: 70,
    alignItems: "center",
    borderRadius: 40,
  },
  textoBotao: {
    fontSize: 25,
    fontWeight: 'bold',
  },
});

export default Calculadora;



// CÓDIGO DESENVOLVIDO PELO PROFESSOR - CALCULADORA:
// import {
//   Text,
//   SafeAreaView,
//   View,
//   StyleSheet,
//   TouchableOpacity,
// } from 'react-native';
// import { useState } from 'react';

// export default function App() {
//   const [valorDigitado, setValorDigitado] = useState('');
//   const [resultado, setResultado] = useState('');

//   const handlePress = (value) => {
//     setValorDigitado((prev) => prev + value);
//   };

//   const igual = () => {
//     try {
//       const calcResult = eval(valorDigitado);
//       setResultado(valorDigitado);
//       setValorDigitado(calcResult.toString());
//     } catch (error) {
//       setResultado('Erro');
//     }
//   };

//   const handleClear = () => {
//     setResultado('');
//     setValorDigitado('');
//   };

//   return (
//     <View style={styles.container}>
//       <View style={styles.display}>
//         <Text style={styles.resultText}>{resultado}</Text>
//         <Text style={styles.inputText}>{valorDigitado}</Text>
//       </View>

//       {/* botões da calculadora */}
//       <View style={styles.buttons}>
//         <View style={styles.row}>
//           <TouchableOpacity
//             style={styles.button}
//             onPress={() => handlePress('7')}>
//             <Text style={styles.buttonText}>7</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={styles.button}
//             onPress={() => handlePress('8')}>
//             <Text style={styles.buttonText}>8</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={styles.button}
//             onPress={() => handlePress('9')}>
//             <Text style={styles.buttonText}>9</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={styles.button}
//             onPress={() => handlePress(' / ')}>
//             <Text style={styles.buttonText}>÷</Text>
//           </TouchableOpacity>
//         </View>

//         <View style={styles.row}>
//           <TouchableOpacity
//             style={styles.button}
//             onPress={() => handlePress('4')}>
//             <Text style={styles.buttonText}>4</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={styles.button}
//             onPress={() => handlePress('5')}>
//             <Text style={styles.buttonText}>5</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={styles.button}
//             onPress={() => handlePress('6')}>
//             <Text style={styles.buttonText}>6</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={styles.button}
//             onPress={() => handlePress(' * ')}>
//             <Text style={styles.buttonText}>×</Text>
//           </TouchableOpacity>
//         </View>

//         <View style={styles.row}>
//           <TouchableOpacity
//             style={styles.button}
//             onPress={() => handlePress('1')}>
//             <Text style={styles.buttonText}>1</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={styles.button}
//             onPress={() => handlePress('2')}>
//             <Text style={styles.buttonText}>2</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={styles.button}
//             onPress={() => handlePress('3')}>
//             <Text style={styles.buttonText}>3</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={styles.button}
//             onPress={() => handlePress(' - ')}>
//             <Text style={styles.buttonText}>-</Text>
//           </TouchableOpacity>
//         </View>

//         <View style={styles.row}>
//           <TouchableOpacity style={styles.button} onPress={handleClear}>
//             <Text style={styles.buttonText}>C</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={styles.button}
//             onPress={() => handlePress('0')}>
//             <Text style={styles.buttonText}>0</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={styles.button}
//             onPress={() => handlePress('.')}>
//             <Text style={styles.buttonText}>,</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={styles.button}
//             onPress={() => handlePress(' + ')}>
//             <Text style={styles.buttonText}>+</Text>
//           </TouchableOpacity>
//         </View>

//         <View style={styles.row}>
//           <TouchableOpacity style={styles.button} onPress={igual}>
//             <Text style={styles.buttonText}>=</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: 'flex-end',
//     padding: 20,
//     backgroundColor: '#222',
//   },
//   display: {
//     marginBottom: 20,
//     padding: 20,
//     minHeight: 100,
//     justifyContent: 'center',
//     alignItems: 'flex-end',
//     borderRadius: 10,
//     backgroundColor: '#333',
//   },
//   inputText: {
//     fontSize: 28,
//     color: '#fff',
//   },
//   resultText: {
//     fontSize: 24,
//     color: '#aaa',
//     fontWeight: 'bold',
//   },
//   buttons: {
//     marginBottom: 40,
//   },
//   row: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 10,
//   },
//   button: {
//     flex: 1,
//     alignItems: 'center',
//     margin: 5,
//     paddingVertical: 20,
//     borderRadius: 10,
//     backgroundColor: '#444',
//   },
//   buttonText: {
//     fontSize: 24,
//     color: '#fff',
//   },
// });
