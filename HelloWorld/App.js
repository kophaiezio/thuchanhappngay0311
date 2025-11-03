import React from 'react';
// Import file Bai5_TinhDiem.js mà bạn vừa tạo
import Bai4 from './ProfileScreen.js';
import Bai5 from './Bai5_TinhDiem';
import Bai6 from './Bai6_DoiMau';
import Bai7 from './Bai7_TodoList';


// import default function App() {
  return <Bai7 />
//}


// Import các thư viện Navigation
import React from 'react'; // <-- CHỈ IMPORT 1 LẦN
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

// Import 2 màn hình
import HomeScreen from './HomeScreen';
import ProfileScreen from './ProfileScreen'; // <-- Tên file là ProfileScreen.js

// Tạo Stack
const Stack = createStackNavigator();

// BẮT ĐẦU function App
export default function App() {
  
  // return nằm BÊN TRONG function App
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ title: 'Trang chủ' }}
        />
        <Stack.Screen 
          name="Profile" 
          component={ProfileScreen} 
          options={{ title: 'Hồ sơ cá nhân' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
} // KẾT THÚC function App

