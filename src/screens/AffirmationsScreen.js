import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ContentGenerator } from '../services/ContentGenerator';

export default function AffirmationsScreen({ navigation }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = () => {
    const allCategories = ContentGenerator.getAffirmationCategories();
    setCategories(allCategories);
  };

  const getIconName = (iconName) => {
    const iconMap = {
      wallet: 'wallet',
      people: 'people',
      heart: 'heart',
      briefcase: 'briefcase',
      book: 'book',
      'document-text': 'document-text',
      medical: 'medical',
      sunny: 'sunny',
      'heart-circle': 'heart-circle',
      rose: 'rose',
      'heart-pulse': 'heart-pulse',
      'cloud-outline': 'cloud-outline',
      leaf: 'leaf',
      shield: 'shield',
      'heart-outline': 'heart-outline',
    };
    return iconMap[iconName] || 'star';
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <LinearGradient
        colors={['#8B7355', '#9B8365']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Bible-Based Affirmations</Text>
        <Text style={styles.headerSubtitle}>Encouragement for every area of life</Text>
      </LinearGradient>

      <View style={styles.introContainer}>
        <Text style={styles.introText}>
          These affirmations are rooted in Scripture and designed to strengthen 
          your faith and encourage your heart in every season of life.
        </Text>
      </View>

      <View style={styles.categoriesContainer}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category.key}
            style={styles.categoryCard}
            onPress={() => navigation.navigate('AffirmationCategory', { categoryKey: category.key })}
            activeOpacity={0.8}
          >
            <View style={[styles.categoryIconContainer, { backgroundColor: '#8B7355' + '20' }]}>
              <Ionicons name={getIconName(category.icon)} size={32} color="#8B7355" />
            </View>
            <View style={styles.categoryContent}>
              <Text style={styles.categoryTitle}>{category.title}</Text>
            </View>
            <Ionicons name="chevron-forward" size={24} color="#999" />
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  contentContainer: {
    paddingBottom: 20,
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  introContainer: {
    backgroundColor: '#fff',
    margin: 20,
    marginTop: 20,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  introText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#555',
    textAlign: 'center',
  },
  categoriesContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  categoryCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  categoryContent: {
    flex: 1,
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
});

