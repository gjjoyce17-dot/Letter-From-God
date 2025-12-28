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
import { StorageService } from '../services/StorageService';
import { ShareService } from '../services/ShareService';

export default function AffirmationCategoryScreen({ route }) {
  const { categoryKey } = route.params;
  const [affirmation, setAffirmation] = useState(null);
  const [category, setCategory] = useState(null);
  const [favorites, setFavorites] = useState(new Set());

  useEffect(() => {
    loadAffirmation();
    loadFavorites();
  }, [categoryKey]);

  const loadFavorites = async () => {
    const favs = await StorageService.getFavoriteAffirmations();
    const favIds = new Set(favs.map(f => f.id));
    setFavorites(favIds);
  };

  const loadAffirmation = () => {
    const allCategories = ContentGenerator.getAffirmationCategories();
    const selectedCategory = allCategories.find(cat => cat.key === categoryKey);
    
    if (selectedCategory) {
      setCategory(selectedCategory);
      const categoryAffirmations = ContentGenerator.generateAffirmations(categoryKey);
      // Get a random affirmation
      const randomIndex = Math.floor(Math.random() * categoryAffirmations.length);
      setAffirmation(categoryAffirmations[randomIndex]);
    }
  };

  const getNewAffirmation = () => {
    const categoryAffirmations = ContentGenerator.generateAffirmations(categoryKey);
    const randomIndex = Math.floor(Math.random() * categoryAffirmations.length);
    setAffirmation(categoryAffirmations[randomIndex]);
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

  if (!category) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <LinearGradient
        colors={['#8B7355', '#9B8365']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View style={[styles.headerIconContainer, { backgroundColor: 'rgba(255, 255, 255, 0.2)' }]}>
            <Ionicons name={getIconName(category.icon)} size={32} color="#fff" />
          </View>
          <Text style={styles.headerTitle}>{category.title}</Text>
          <Text style={styles.headerSubtitle}>Bible-based affirmations</Text>
        </View>
      </LinearGradient>

      {affirmation && (
        <>
          <View style={styles.affirmationCard}>
            <View style={styles.affirmationContent}>
              <Ionicons name="quote" size={32} color="#8B7355" style={styles.quoteIcon} />
              <Text style={styles.affirmationText}>{affirmation.text}</Text>
            </View>
            <View style={styles.verseContainer}>
              <Ionicons name="book" size={16} color="#8B7355" />
              <Text style={styles.verseReference}>{affirmation.verse}</Text>
            </View>
            <View style={styles.actionButtons}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={async () => {
                  const added = await StorageService.toggleFavoriteAffirmation(affirmation);
                  if (added !== null) {
                    loadFavorites();
                  }
                }}
              >
                <Ionicons 
                  name={favorites.has(affirmation.id) ? "heart" : "heart-outline"} 
                  size={20} 
                  color={favorites.has(affirmation.id) ? "#8B7355" : "#999"} 
                />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={async () => {
                  const text = ShareService.formatAffirmationForSharing(affirmation);
                  await ShareService.copyToClipboard(text);
                }}
              >
                <Ionicons name="copy-outline" size={20} color="#999" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={async () => {
                  const text = ShareService.formatAffirmationForSharing(affirmation);
                  await ShareService.shareText(text);
                }}
              >
                <Ionicons name="share-outline" size={20} color="#999" />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={styles.newAffirmationButton}
            onPress={getNewAffirmation}
          >
            <Ionicons name="refresh" size={20} color="#fff" />
            <Text style={styles.newAffirmationButtonText}>Get Another Affirmation</Text>
          </TouchableOpacity>
        </>
      )}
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  header: {
    paddingTop: 60,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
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
  affirmationsContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  affirmationCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 28,
    margin: 20,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
    minHeight: 200,
    justifyContent: 'center',
  },
  affirmationContent: {
    marginBottom: 20,
    alignItems: 'center',
  },
  quoteIcon: {
    marginBottom: 16,
  },
  affirmationText: {
    fontSize: 20,
    lineHeight: 32,
    color: '#333',
    fontWeight: '500',
    textAlign: 'center',
  },
  verseContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  verseReference: {
    fontSize: 14,
    color: '#8B7355',
    fontWeight: '600',
    marginLeft: 8,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    gap: 20,
  },
  actionButton: {
    padding: 10,
  },
  newAffirmationButton: {
    backgroundColor: '#8B7355',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  newAffirmationButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});

