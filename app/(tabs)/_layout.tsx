// import { Tabs } from 'expo-router';
// import { View, Text } from 'react-native';

// export default function TabsLayout() {
//   return (
//     <Tabs
//       screenOptions={{
//         tabBarStyle: {
//           height: 70,          
//           paddingBottom: 5,    
//           paddingTop: 5,      
//           backgroundColor: '#1e90ff',  
//         },
//         tabBarLabelStyle: {
//           fontSize: 14,
//           fontWeight: '600',
//         },
//         tabBarActiveTintColor: '#fff',
//         tabBarInactiveTintColor: '#cce6ff',
//       }}
//     >
//       <Tabs.Screen name="index" options={{ title: 'Home' }} />
//       <Tabs.Screen name="shop" options={{ title: 'Shop' }} />
//       <Tabs.Screen name="submitted" options={{ title: 'Submitted Cart' }} />
//     </Tabs>
//   );
// }




import DrawerNavigator from './DrawerNavigator';

export default function TabsLayout() {
  return <DrawerNavigator />;
}

