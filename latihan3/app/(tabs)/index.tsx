import React, { useState } from "react";
import { Button, Image, Text, View } from "react-native";

export default function App() { 

  const [tampilFoto, setTampilFoto] = useState(false);
  //induk function
  return (
  <View style={{ backgroundColor: "#ddd", padding: 10}}>
    <Text style={{ color: "navy", padding: 10 }}>
      Hallo React Native! Saya Ajeng Reyra
      </Text>
      <Button
        title="NIM Saya"
        onPress={() => {
          alert("NIM saya 232505011");
        }}
        />
        <View style={{marginTop: 10 }}>
      <Button
        title="Foto Saya"
        onPress={() => {
          setTampilFoto(!tampilFoto);
        }}
        />
        </View>
        
        {/* render image jika variabel tampilFoto is true */}
        {tampilFoto && ( 
           <View style={{ marginTop: 10 }}>
      <Image 
      source={require("./images/Fotoku.jpeg")} 
      style={{ width: "100%", height: 600 }}
        />
        </View>
        )}
        </View>
  );
}