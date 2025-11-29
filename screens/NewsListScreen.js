import React from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  StyleSheet 
} from 'react-native';

const NewsListScreen = ({ navigation }) => {
  // Массив статей для примера
  const newsData = [
    { id: '1', title: 'Новость 1', content: 'Содержание первой новости...' },
    { id: '2', title: 'Новость 2', content: 'Содержание второй новости...' },
    { id: '3', title: 'Новость 3', content: 'Содержание третьей новости...' },
    { id: '4', title: 'Новость 4', content: 'Содержание четвертой новости...' },
    { id: '5', title: 'Новость 5', content: 'Содержание пятой новости...' },
  ];

  const renderNewsItem = ({ item }) => (
    <TouchableOpacity
      style={styles.newsItem}
      onPress={() => navigation.navigate('NewsDetail', { 
        id: item.id, 
        title: item.title,
        content: item.content 
      })}
    >
      <Text style={styles.newsTitle}>{item.title}</Text>
      <Text style={styles.newsPreview}>
        {item.content.substring(0, 50)}...
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Последние новости</Text>
      <FlatList
        data={newsData}
        renderItem={renderNewsItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  newsItem: {
    backgroundColor: 'white',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  newsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#2f95dc',
  },
  newsPreview: {
    fontSize: 14,
    color: '#666',
  },
});

export default NewsListScreen;