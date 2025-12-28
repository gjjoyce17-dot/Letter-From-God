import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ContentGenerator } from '../services/ContentGenerator';
import { StorageService } from '../services/StorageService';
import { ShareService } from '../services/ShareService';

export default function HomeScreen({ navigation }) {
  const [dailyVerse, setDailyVerse] = useState(null);

  useEffect(() => {
    loadDailyVerse();
  }, []);

  const loadDailyVerse = async () => {
    try {
      let verse = await StorageService.getDailyVerse();
      
      // If no verse for today, generate a new one
      if (!verse) {
        verse = ContentGenerator.generateDailyVerse();
        await StorageService.saveDailyVerse(verse);
      }
      
      setDailyVerse(verse);
    } catch (error) {
      console.error('Error loading daily verse:', error);
      // Set a fallback verse if there's an error
      try {
        const fallbackVerse = ContentGenerator.generateDailyVerse();
        setDailyVerse(fallbackVerse);
      } catch (fallbackError) {
        console.error('Error generating fallback verse:', fallbackError);
        setDailyVerse({
          text: 'For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.',
          reference: 'Jeremiah 29:11'
        });
      }
    }
  };
  const features = [
    {
      title: 'Letter From God',
      description: 'Receive a personalized letter of encouragement',
      icon: 'mail',
      screen: 'Letter',
      color: '#8B7355',
    },
    {
      title: 'Gratitude Journal',
      description: 'Reflect on God\'s blessings in your life',
      icon: 'heart',
      screen: 'Gratitude',
      color: '#9B8365',
    },
    {
      title: 'Faith Commitments',
      description: 'Make faith-based promises to God',
      icon: 'bookmark',
      screen: 'Promises',
      color: '#AB9375',
    },
    {
      title: 'Affirmations',
      description: 'Bible-based affirmations for every area of life',
      icon: 'star',
      screen: 'Affirmations',
      color: '#BBA385',
    },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <LinearGradient
        colors={['#8B7355', '#9B8365', '#AB9375']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Daily Devotion</Text>
        <Text style={styles.headerSubtitle}>Your Spiritual Companion</Text>
      </LinearGradient>

      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeText}>
          Find encouragement, reflection, and hope through Scripture-based content 
          designed to strengthen your faith journey every day.
        </Text>
      </View>

      <View style={styles.verseSection}>
        <View style={styles.dailyVerseHeader}>
          <Ionicons name="sunny" size={20} color="#8B7355" />
          <Text style={styles.dailyVerseTitle}>Verse of the Day</Text>
        </View>
        {dailyVerse ? (
          <>
            <Text style={styles.verseText}>
              "{dailyVerse.text}"
            </Text>
            <Text style={styles.verseReference}>— {dailyVerse.reference}</Text>
            <View style={styles.verseActions}>
              <TouchableOpacity
                style={styles.verseActionButton}
                onPress={async () => {
                  const text = ShareService.formatVerseForSharing(dailyVerse);
                  await ShareService.copyToClipboard(text);
                }}
              >
                <Ionicons name="copy-outline" size={16} color="#8B7355" />
                <Text style={styles.verseActionText}>Copy</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.verseActionButton}
                onPress={async () => {
                  const text = ShareService.formatVerseForSharing(dailyVerse);
                  await ShareService.shareText(text);
                }}
              >
                <Ionicons name="share-outline" size={16} color="#8B7355" />
                <Text style={styles.verseActionText}>Share</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <Text style={styles.verseText}>Loading...</Text>
        )}
      </View>

      <View style={styles.featuresContainer}>
        {features.map((feature, index) => (
          <TouchableOpacity
            key={index}
            style={styles.featureCard}
            onPress={() => navigation.navigate(feature.screen)}
            activeOpacity={0.8}
          >
            <View style={[styles.featureIconContainer, { backgroundColor: feature.color + '20' }]}>
              <Ionicons name={feature.icon} size={32} color={feature.color} />
            </View>
            <View style={styles.featureContent}>
              <Text style={styles.featureTitle}>{feature.title}</Text>
              <Text style={styles.featureDescription}>{feature.description}</Text>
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
    paddingBottom: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 6,
    textAlign: 'center',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
    textAlign: 'center',
    fontWeight: '400',
  },
  welcomeSection: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  welcomeText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#555',
    textAlign: 'center',
  },
  featuresContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  featureCard: {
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
  featureIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  verseSection: {
    backgroundColor: '#fff',
    margin: 20,
    marginTop: 10,
    padding: 24,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  verseText: {
    fontSize: 16,
    lineHeight: 26,
    color: '#555',
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 12,
  },
  verseReference: {
    fontSize: 14,
    color: '#8B7355',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 8,
  },
  dailyVerseHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  dailyVerseTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B7355',
    marginLeft: 8,
  },
  verseActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
    gap: 20,
  },
  verseActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  verseActionText: {
    fontSize: 13,
    color: '#8B7355',
    fontWeight: '600',
    marginLeft: 4,
  },
});

