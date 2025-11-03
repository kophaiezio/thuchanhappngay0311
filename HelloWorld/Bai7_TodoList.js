// Import các thư viện cần thiết
import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  Button, 
  FlatList,    // Component để hiển thị danh sách
  TouchableOpacity // Component để tạo nút "X" có thể bấm
} from 'react-native';

export default function Bai7_TodoList() {
  
  // State để lưu text người dùng đang gõ
  const [text, setText] = useState('');
  
  // State để lưu danh sách công việc (mảng các object)
  const [tasks, setTasks] = useState([
    { id: '1', text: 'Học React Native' },
    { id: '2', text: 'Làm Bài 7' },
  ]);

  // Hàm thêm công việc mới
  const themCongViec = () => {
    // Chỉ thêm nếu text không rỗng
    if (text.trim().length > 0) {
      // Thêm công việc mới vào danh sách
      // '...' là "spread operator", dùng để copy lại mảng cũ
      // và thêm object mới vào cuối
      setTasks([
        ...tasks, 
        { id: Math.random().toString(), text: text }
      ]);
      // Xóa text trong ô input sau khi thêm
      setText('');
    }
  };

  // Hàm xóa công việc
  const xoaCongViec = (id) => {
    // Lọc ra danh sách mới, loại bỏ công việc có id được chọn
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Hàm render từng mục trong danh sách (cho FlatList)
  const renderItem = ({ item }) => (
    <View style={styles.taskItem}>
      <Text style={styles.taskText}>{item.text}</Text>
      {/* Nút "X" để xóa */}
      <TouchableOpacity onPress={() => xoaCongViec(item.id)}>
        <Text style={styles.deleteButton}>X</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Danh sách công việc</Text>

      {/* Phần nhập liệu và nút Thêm */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Nhập công việc mới..."
          value={text}
          onChangeText={setText}
        />
        <Button title="Thêm" onPress={themCongViec} />
      </View>

      {/* Phần hiển thị danh sách */}
      <FlatList
        data={tasks}       // Dữ liệu đầu vào
        renderItem={renderItem} // Cách hiển thị từng mục
        keyExtractor={item => item.id} // Khóa (key) cho mỗi mục
        style={styles.list}
      />
    </View>
  );
}

// Phần Style cho Bài 7
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: 60, // Thêm padding ở trên cho đẹp
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  inputContainer: {
    flexDirection: 'row', // Sắp xếp input và button nằm ngang
    marginBottom: 20,
  },
  input: {
    flex: 1, // Chiếm phần lớn không gian
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginRight: 10,
    backgroundColor: '#fff',
    fontSize: 16,
  },
  list: {
    flex: 1, // Chiếm phần còn lại của màn hình
  },
  taskItem: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row', // Sắp xếp text và nút "X" nằm ngang
    justifyContent: 'space-between', // Đẩy text và nút "X" ra 2 đầu
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  taskText: {
    fontSize: 18,
    flex: 1, // Cho phép text xuống dòng nếu quá dài
  },
  deleteButton: {
    fontSize: 18,
    color: 'red',
    fontWeight: 'bold',
    marginLeft: 15, // Khoảng cách giữa text và nút "X"
  },
});
