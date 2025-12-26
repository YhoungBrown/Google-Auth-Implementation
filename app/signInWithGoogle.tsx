import React from 'react'
import { Text, TouchableOpacity } from 'react-native'

const SignInWithGoogle = () => {

    const signInWithGoogle = () => {
        
    }
    
  return (
    <TouchableOpacity 
    onPress={() => signInWithGoogle}
    style={{justifyContent: "center", alignItems: "center", width: "80%", height: 50, backgroundColor: "green", borderRadius: 15}}>
      <Text>signInWithGoogle</Text>
    </TouchableOpacity>
  )
}

export default SignInWithGoogle