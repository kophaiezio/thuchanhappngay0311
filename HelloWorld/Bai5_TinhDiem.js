// Import các thư viện cần thiết
import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  Button,    
  Alert      
} from 'react-native';

export default function Bai5_TinhDiem() {
  const [textToan, setTextToan] = useState('');
  const [textLy, setTextLy] = useState('');
  const [textHoa, setTextHoa] = useState('');
  const [trungBinh, setTrungBinh] = useState(null);

  const tinhDiemTrungBinh = () => {
    const diemToan = parseFloat(textToan);
    const diemLy = parseFloat(textLy);
    const diemHoa = parseFloat(textHoa);

    if (isNaN(diemToan) || isNaN(diemLy) || isNaN(diemHoa)) {
      Alert.alert("Lỗi", "Vui lòng nhập đúng điểm cho cả 3 môn!");
      return;
    }

    const ketQua = (diemToan + diemLy + diemHoa) / 3;
    setTrungBinh(ketQua.toFixed(2));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Tính điểm trung bình 3 môn</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập điểm Toán"
        keyboardType="numeric"
        value={textToan}
        onChangeText={setTextToan}
      />

      <TextInput
        style={styles.input}
        placeholder="Nhập điểm Lý"
        keyboardType="numeric"
        value={textLy}
        onChangeText={setTextLy}
      />

      <TextInput
        style={styles.input}
        placeholder="Nhập điểm Hóa"
        keyboardType="numeric"
        value={textHoa}
        onChangeText={setTextHoa}
      />

      <Button
        title="Tính điểm"
        onPress={tinhDiemTrungBinh}
        color="#007BFF"
      />

      {trungBinh !== null && (
        <Text style={styles.result}>
          Điểm trung bình của bạn là: {trungBinh}
        </Text>
      )}
    </View>
  );
}

// Phần Style cho Bài 5
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '90%',
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  result: {
    marginTop: 30,
    fontSize: 20,
    fontWeight: 'bold',
    color: 'green',
  },
});
