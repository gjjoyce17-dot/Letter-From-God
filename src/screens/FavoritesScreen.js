import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { StorageService } from '../services/StorageService';
import { ShareService } from '../services/ShareService';

export default function FavoritesScreen() {
  const [activeTab, setActiveTab] = useState('letters'); // 'letters', 'affirmations'
  const [favoriteLetters, setFavoriteLetters] = useState([]);
  const [favoriteAffirmations, setFavoriteAffirmations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
  }, []);

  useEffect(() => {
    loadFavorites();
  }, [activeTab]);

  const loadFavorites = async () => {
    setLoading(true);
    try {
      if (activeTab === 'letters') {
        const letters = await StorageService.getFavoriteLetters();
        setFavoriteLetters(letters);
      } else {
        const affirmations = await StorageService.getFavoriteAffirmations();
        setFavoriteAffirmations(affirmations);
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
    setLoading(false);
  };

  const handleRemoveLetter = async (letterId) => {
    Alert.alert(
      'Remove Favorite',
      'Are you sure you want to remove this letter from favorites?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            await StorageService.removeFavoriteLetter(letterId);
            loadFavorites();
          },
        },
      ]
    );
  };

  const handleRemoveAffirmation = async (affirmationId) => {
    Alert.alert(
      'Remove Favorite',
      'Are you sure you want to remove this affirmation from favorites?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: async () => {
            const affirmations = await StorageService.getFavoriteAffirmations();
            const affirmation = affirmations.find(a => a.id === affirmationId);
            if (affirmation) {
              await StorageService.toggleFavoriteAffirmation(affirmation);
              loadFavorites();
            }
          },
        },
      ]
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      });
    } catch {
      return '';
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#8B7355', '#9B8365']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>My Favorites</Text>
        <Text style={styles.headerSubtitle}>Saved letters and affirmations</Text>
      </LinearGradient>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'letters' && styles.tabActive]}
          onPress={() => setActiveTab('letters')}
        >
          <Ionicons 
            name={activeTab === 'letters' ? 'mail' : 'mail-outline'} 
            size={20} 
            color={activeTab === 'letters' ? '#8B7355' : '#999'} 
          />
          <Text style={[styles.tabText, activeTab === 'letters' && styles.tabTextActive]}>
            Letters ({favoriteLetters.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'affirmations' && styles.tabActive]}
          onPress={() => setActiveTab('affirmations')}
        >
          <Ionicons 
            name={activeTab === 'affirmations' ? 'star' : 'star-outline'} 
            size={20} 
            color={activeTab === 'affirmations' ? '#8B7355' : '#999'} 
          />
          <Text style={[styles.tabText, activeTab === 'affirmations' && styles.tabTextActive]}>
            Affirmations ({favoriteAffirmations.length})
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        {activeTab === 'letters' ? (
          favoriteLetters.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="mail-outline" size={64} color="#ccc" />
              <Text style={styles.emptyText}>No favorite letters yet</Text>
              <Text style={styles.emptySubtext}>
                Save letters from the "Letter From God" screen
              </Text>
            </View>
          ) : (
            favoriteLetters.map((letter) => (
              <View key={letter.id} style={styles.letterCard}>
                <View style={styles.letterHeader}>
                  <View style={styles.letterHeaderLeft}>
                    <Ionicons name="mail" size={20} color="#8B7355" />
                    <Text style={styles.letterDate}>
                      {formatDate(letter.savedAt || letter.generatedAt)}
                    </Text>
                  </View>
                  <View style={styles.letterActions}>
                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={async () => {
                        const text = ShareService.formatLetterForSharing(letter, letter.userName || 'Beloved Child');
                        await ShareService.copyToClipboard(text);
                      }}
                    >
                      <Ionicons name="copy-outline" size={18} color="#8B7355" />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() => handleRemoveLetter(letter.id)}
                    >
                      <Ionicons name="trash-outline" size={18} color="#e74c3c" />
                    </TouchableOpacity>
                  </View>
                </View>
                <Text style={styles.letterOpening} numberOfLines={3}>
                  {letter.opening || 'A letter from God'}
                </Text>
                {letter.scriptures && letter.scriptures.length > 0 && (
                  <View style={styles.versePreview}>
                    <Ionicons name="book" size={14} color="#8B7355" />
                    <Text style={styles.versePreviewText}>
                      {letter.scriptures[0]?.reference || 'Scripture'}
                    </Text>
                  </View>
                )}
              </View>
            ))
          )
        ) : (
          favoriteAffirmations.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="star-outline" size={64} color="#ccc" />
              <Text style={styles.emptyText}>No favorite affirmations yet</Text>
              <Text style={styles.emptySubtext}>
                Save affirmations from any category
              </Text>
            </View>
          ) : (
            favoriteAffirmations.map((affirmation) => (
              <View key={affirmation.id} style={styles.affirmationCard}>
                <View style={styles.affirmationHeader}>
                  <View style={styles.affirmationHeaderLeft}>
                    <Ionicons name="star" size={18} color="#8B7355" />
                    <Text style={styles.affirmationDate}>
                      {formatDate(affirmation.savedAt)}
                    </Text>
                  </View>
                  <View style={styles.affirmationActions}>
                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={async () => {
                        const text = ShareService.formatAffirmationForSharing(affirmation);
                        await ShareService.copyToClipboard(text);
                      }}
                    >
                      <Ionicons name="copy-outline" size={18} color="#8B7355" />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.actionButton}
                      onPress={() => handleRemoveAffirmation(affirmation.id)}
                    >
                      <Ionicons name="trash-outline" size={18} color="#e74c3c" />
                    </TouchableOpacity>
                  </View>
                </View>
                <View style={styles.affirmationContent}>
                  <Ionicons name="quote" size={24} color="#8B7355" style={styles.quoteIcon} />
                  <Text style={styles.affirmationText}>{affirmation.text}</Text>
                </View>
                <View style={styles.verseContainer}>
                  <Ionicons name="book" size={14} color="#8B7355" />
                  <Text style={styles.verseReference}>{affirmation.verse}</Text>
                </View>
              </View>
            ))
          )
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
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
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  tabActive: {
    backgroundColor: '#f5f5f5',
  },
  tabText: {
    fontSize: 14,
    color: '#999',
    fontWeight: '600',
    marginLeft: 6,
  },
  tabTextActive: {
    color: '#8B7355',
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#999',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 8,
    textAlign: 'center',
  },
  letterCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  letterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  letterHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  letterDate: {
    fontSize: 12,
    color: '#999',
    marginLeft: 8,
  },
  letterActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButton: {
    padding: 4,
  },
  letterOpening: {
    fontSize: 15,
    lineHeight: 22,
    color: '#555',
    marginBottom: 12,
  },
  versePreview: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  versePreviewText: {
    fontSize: 12,
    color: '#8B7355',
    fontWeight: '600',
    marginLeft: 6,
  },
  affirmationCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 18,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  affirmationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  affirmationHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  affirmationDate: {
    fontSize: 12,
    color: '#999',
    marginLeft: 8,
  },
  affirmationActions: {
    flexDirection: 'row',
    gap: 12,
  },
  affirmationContent: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  quoteIcon: {
    marginRight: 8,
    marginTop: 2,
  },
  affirmationText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
    color: '#555',
    fontStyle: 'italic',
  },
  verseContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9f9f9',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  verseReference: {
    fontSize: 12,
    color: '#8B7355',
    fontWeight: '600',
    marginLeft: 6,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
});

