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

export default function PromisesScreen() {
  const [promises, setPromises] = useState([]);
  const [selectedPromises, setSelectedPromises] = useState(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const allPromises = ContentGenerator.generatePromises();
    setPromises(allPromises);
    
    // Load saved selections
    const saved = await StorageService.getSelectedPromises();
    setSelectedPromises(new Set(saved));
    setLoading(false);
  };

  const togglePromise = async (promiseId) => {
    const newSelected = new Set(selectedPromises);
    if (newSelected.has(promiseId)) {
      newSelected.delete(promiseId);
    } else {
      newSelected.add(promiseId);
    }
    setSelectedPromises(newSelected);
    
    // Save to storage
    await StorageService.saveSelectedPromises(Array.from(newSelected));
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <LinearGradient
        colors={['#8B7355', '#9B8365']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Faith Commitments</Text>
        <Text style={styles.headerSubtitle}>Make faith-based promises to God</Text>
      </LinearGradient>

      <View style={styles.introContainer}>
        <Text style={styles.introText}>
          These are not resolutions, but promises—commitments to walk in faith 
          and trust God more deeply. Select the commitments that resonate with your heart.
        </Text>
      </View>

      <View style={styles.promisesContainer}>
        {promises.map((promise) => {
          const isSelected = selectedPromises.has(promise.id);
          return (
            <TouchableOpacity
              key={promise.id}
              style={[
                styles.promiseCard,
                isSelected && styles.promiseCardSelected
              ]}
              onPress={() => togglePromise(promise.id)}
              activeOpacity={0.8}
            >
              <View style={styles.promiseHeader}>
                <View style={styles.checkboxContainer}>
                  <Ionicons
                    name={isSelected ? "checkmark-circle" : "ellipse-outline"}
                    size={28}
                    color={isSelected ? "#8B7355" : "#ccc"}
                  />
                </View>
                <View style={styles.promiseContent}>
                  <Text style={styles.promiseCommitment}>{promise.commitment}</Text>
                </View>
              </View>

              <View style={styles.verseContainer}>
                <Ionicons name="book" size={16} color="#8B7355" />
                <Text style={styles.verseText}>"{promise.verse.text}"</Text>
                <Text style={styles.verseReference}>— {promise.verse.reference}</Text>
              </View>

              <View style={styles.reflectionContainer}>
                <Text style={styles.reflectionText}>{promise.reflection}</Text>
              </View>
              
              <View style={styles.promiseActions}>
                <TouchableOpacity
                  style={styles.promiseActionButton}
                  onPress={async () => {
                    const text = ShareService.formatPromiseForSharing(promise);
                    await ShareService.copyToClipboard(text);
                  }}
                >
                  <Ionicons name="copy-outline" size={16} color="#8B7355" />
                  <Text style={styles.promiseActionText}>Copy</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.promiseActionButton}
                  onPress={async () => {
                    const text = ShareService.formatPromiseForSharing(promise);
                    await ShareService.shareText(text);
                  }}
                >
                  <Ionicons name="share-outline" size={16} color="#8B7355" />
                  <Text style={styles.promiseActionText}>Share</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {selectedPromises.size > 0 && (
        <View style={styles.summaryContainer}>
          <Text style={styles.summaryText}>
            You've selected {selectedPromises.size} promise{selectedPromises.size !== 1 ? 's' : ''} for this year.
          </Text>
          <Text style={styles.summarySubtext}>
            May God strengthen you to keep these commitments as you walk in faith.
          </Text>
        </View>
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
  promisesContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  promiseCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  promiseCardSelected: {
    borderColor: '#8B7355',
    backgroundColor: '#faf9f7',
  },
  promiseHeader: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  checkboxContainer: {
    marginRight: 12,
  },
  promiseContent: {
    flex: 1,
  },
  promiseCommitment: {
    fontSize: 17,
    fontWeight: '600',
    color: '#333',
    lineHeight: 24,
  },
  verseContainer: {
    backgroundColor: '#f9f9f9',
    padding: 16,
    borderRadius: 8,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#8B7355',
  },
  verseText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#555',
    fontStyle: 'italic',
    marginTop: 8,
    marginBottom: 8,
  },
  verseReference: {
    fontSize: 13,
    color: '#8B7355',
    fontWeight: '600',
    textAlign: 'right',
  },
  reflectionContainer: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  reflectionText: {
    fontSize: 15,
    lineHeight: 22,
    color: '#666',
    fontStyle: 'italic',
  },
  summaryContainer: {
    backgroundColor: '#8B7355',
    margin: 20,
    marginTop: 10,
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
  },
  summaryText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
    textAlign: 'center',
  },
  summarySubtext: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
    textAlign: 'center',
  },
  promiseActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    gap: 16,
  },
  promiseActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  promiseActionText: {
    fontSize: 13,
    color: '#8B7355',
    fontWeight: '600',
    marginLeft: 4,
  },
});

