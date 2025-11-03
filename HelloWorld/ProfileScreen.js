// Import các thư viện cần thiết
import React from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';

// Đổi tên function từ App thành Bai4_DanhThiep
export default function Bai4_DanhThiep() {
  return (
    // View container chính
    <View style={styles.container}>
      
      {/* Đây là cái thẻ danh thiếp */}
      <View style={styles.card}>
        
        {/* 1. Ảnh đại diện */}
        <Image
          source={{ uri: 'https://placehold.co/150x150/E0E0E0/333?text=Ảnh+Đại+Diện' }}
          style={styles.avatar}
        />

        {/* 2. Họ tên */}
        <Text style={styles.name}>Nguyễn Văn A</Text>

        {/* 3. Nghề nghiệp */}
        <Text style={styles.occupation}>Lập trình viên React Native</Text>

        {/* 4. Email hoặc SĐT */}
        <Text style={styles.contact}>Email: contact@example.com</Text>

      </View>
    </View>
  );
}

// Phần Style cho Bài 4
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0', // Màu nền xám nhạt
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    width: '90%',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 8,
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  occupation: {
    fontSize: 18,
    color: '#666',
    marginBottom: 16,
  },
  contact: {
    fontSize: 16,
    color: '#007BFF',
  },
});
