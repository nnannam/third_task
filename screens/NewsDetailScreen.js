import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

const NewsDetailScreen = ({ route }) => {
  const { id, title, content } = route.params;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.id}>ID новости: {id}</Text>
        <Text style={styles.contentText}>
          {content || 'Подробное содержание новости...'}
        </Text>
        <Text style={styles.contentText}>
          Это детальная страница новости. Здесь может быть полный текст статьи, 
          изображения, видео и другая дополнительная информация.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
    backgroundColor: 'white',
    margin: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
    textAlign: 'center',
  },
  id: {
    fontSize: 14,
    color: '#666',
    marginBottom: 16,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  contentText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#444',
    marginBottom: 12,
  },
});

export default NewsDetailScreen;