// Import các thư viện cần thiết
import React, { useState } from 'react';
import { StyleSheet, View, Button, StatusBar } from 'react-native';

// Đổi tên function thành Bai6_DoiMau
export default function Bai6_DoiMau() {
  
  // Bước 1: Dùng useState để "nhớ" màu nền.
  // Bắt đầu bằng màu trắng ('#ffffff')
  const [mauNen, setMauNen] = useState('#ffffff');

  // Bước 2: Tạo hàm để đổi màu ngẫu nhiên
  const doiMauNgauNhien = () => {
    // Tạo màu HEX ngẫu nhiên (ví dụ: '#FF0000', '#33AAFF')
    // Math.random() tạo số từ 0 -> 1
    // .toString(16) chuyển sang hệ 16 (hệ màu HEX)
    // .slice(2, 8) cắt lấy 6 ký tự màu
    const mauNgauNhien = '#' + ('000000' + Math.floor(Math.random() * 16777215).toString(16)).slice(-6);
    
    // Bước 3: Cập nhật state 'mauNen' bằng màu mới
    setMauNen(mauNgauNhien);
  };

  return (
    // Bước 4: Gắn state 'mauNen' vào style của View
    // Ta dùng mảng [styles.container, { backgroundColor: ... }]
    // để kết hợp style tĩnh (styles.container) và style động (backgroundColor)
    <View style={[styles.container, { backgroundColor: mauNen }]}>
      
      {/* Tạo một View con ở giữa để chứa nút bấm, 
        giúp nút bấm luôn nổi bật 
      */}
      <View style={styles.buttonContainer}>
        <Button
          title="Đổi màu nền"
          onPress={doiMauNgauNhien} // Gọi hàm đổi màu khi bấm
          color="#333" // Đặt màu chữ cho nút
        />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

// Phần Style cho Bài 6
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    // Màu nền sẽ được đưa vào tự động bằng state
  },
  buttonContainer: {
    // Tạo một nền trắng cho nút bấm để dễ nhìn
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
});
