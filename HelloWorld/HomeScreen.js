import React from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';

// 'navigation' là một prop đặc biệt được Stack Navigator tự động truyền vào
export default function HomeScreen({ navigation }) {
  
  const goToProfile = () => {
    // Dùng navigation.navigate để chuyển màn hình
    // 'Profile' là tên màn hình chúng ta đã đăng ký trong App.js
    navigation.navigate('Profile');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Màn hình Home</Text>
      <Button
        title="Xem hồ sơ" // Yêu cầu của Bài 8
        onPress={goToProfile}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});
