import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ContentGenerator } from '../services/ContentGenerator';
import { StorageService } from '../services/StorageService';
import { ShareService } from '../services/ShareService';

export default function LetterScreen() {
  const [userName, setUserName] = useState('Beloved Child');
  const [letter, setLetter] = useState(null);
  const [showNameInput, setShowNameInput] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const savedName = await StorageService.getUserName();
    setUserName(savedName);
    const newLetter = ContentGenerator.generateLetter(savedName);
    setLetter(newLetter);
    setLoading(false);
  };

  const generateNewLetter = () => {
    const newLetter = ContentGenerator.generateLetter(userName);
    setLetter(newLetter);
    setIsFavorite(false);
  };

  const handleNameChange = async (name) => {
    const finalName = name || 'Beloved Child';
    setUserName(finalName);
    await StorageService.saveUserName(finalName);
    setShowNameInput(false);
    generateNewLetter();
  };

  const handleShare = async () => {
    if (!letter) return;
    const text = ShareService.formatLetterForSharing(letter, userName);
    await ShareService.shareText(text);
  };

  const handleCopy = async () => {
    if (!letter) return;
    const text = ShareService.formatLetterForSharing(letter, userName);
    await ShareService.copyToClipboard(text, 'Letter copied to clipboard!');
  };

  const handleToggleFavorite = async () => {
    if (!letter) return;
    
    if (isFavorite) {
      // Remove from favorites (we'd need to track the saved letter ID)
      setIsFavorite(false);
    } else {
      // Add to favorites
      const saved = await StorageService.addFavoriteLetter({
        ...letter,
        userName,
        generatedAt: new Date().toISOString(),
      });
      if (saved) {
        setIsFavorite(true);
        Alert.alert('Saved', 'Letter saved to favorites!');
      }
    }
  };

  if (loading || !letter) {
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
          <Text style={styles.headerTitle}>A Letter From God</Text>
          <TouchableOpacity
            style={styles.nameButton}
            onPress={() => setShowNameInput(!showNameInput)}
          >
            <Ionicons name="person-outline" size={20} color="#fff" />
            <Text style={styles.nameButtonText}>{userName}</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {showNameInput && (
        <View style={styles.nameInputContainer}>
          <TextInput
            style={styles.nameInput}
            placeholder="Enter your name"
            value={userName === 'Beloved Child' ? '' : userName}
            onChangeText={setUserName}
            onSubmitEditing={() => handleNameChange(userName)}
            autoFocus
          />
          <TouchableOpacity
            style={styles.nameInputButton}
            onPress={() => handleNameChange(userName)}
          >
            <Text style={styles.nameInputButtonText}>Update</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={styles.letterContainer}>
        <View style={styles.letterContent}>
          <Text style={styles.letterText}>{letter.opening}</Text>

          <View style={styles.scriptureSection}>
            <Text style={styles.scriptureTitle}>Scripture</Text>
            {letter.scriptures.map((verse, index) => (
              <View key={index} style={styles.verseContainer}>
                <Text style={styles.verseText}>"{verse.text}"</Text>
                <Text style={styles.verseReference}>— {verse.reference}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.letterText}>{letter.encouragement}</Text>

          <View style={styles.closingSection}>
            <Text style={styles.closingText}>{letter.closing}</Text>
            <Text style={styles.signature}>With love,{'\n'}Your Heavenly Father</Text>
          </View>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[
              styles.actionButton, 
              isFavorite && styles.favoriteButtonActive
            ]}
            onPress={handleToggleFavorite}
            activeOpacity={0.8}
          >
            <Ionicons 
              name={isFavorite ? "heart" : "heart-outline"} 
              size={20} 
              color={isFavorite ? "#fff" : "#8B7355"} 
            />
            <Text style={[
              styles.actionButtonText, 
              isFavorite && styles.actionButtonTextActive
            ]}>
              {isFavorite ? 'Saved' : 'Save'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.actionButton, styles.copyButton]}
            onPress={handleCopy}
            activeOpacity={0.8}
          >
            <Ionicons name="copy-outline" size={20} color="#8B7355" />
            <Text style={styles.actionButtonText}>Copy</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.actionButton, styles.shareButton]}
            onPress={handleShare}
            activeOpacity={0.8}
          >
            <Ionicons name="share-outline" size={20} color="#8B7355" />
            <Text style={styles.actionButtonText}>Share</Text>
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity
          style={styles.generateButton}
          onPress={generateNewLetter}
          activeOpacity={0.8}
        >
          <Ionicons name="refresh" size={20} color="#fff" />
          <Text style={styles.generateButtonText}>Generate New Letter</Text>
        </TouchableOpacity>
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
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 16,
    textAlign: 'center',
  },
  nameButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  nameButtonText: {
    color: '#fff',
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
  },
  nameInputContainer: {
    backgroundColor: '#fff',
    margin: 20,
    marginTop: 10,
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  nameInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    marginRight: 12,
  },
  nameInputButton: {
    backgroundColor: '#8B7355',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 8,
    justifyContent: 'center',
  },
  nameInputButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  letterContainer: {
    margin: 20,
    marginTop: 10,
  },
  letterContent: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  letterText: {
    fontSize: 16,
    lineHeight: 26,
    color: '#333',
    marginBottom: 20,
    textAlign: 'left',
  },
  scriptureSection: {
    backgroundColor: '#f9f9f9',
    padding: 20,
    borderRadius: 8,
    marginVertical: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#8B7355',
  },
  scriptureTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#8B7355',
    marginBottom: 16,
  },
  verseContainer: {
    marginBottom: 16,
  },
  verseText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#555',
    fontStyle: 'italic',
    marginBottom: 8,
  },
  verseReference: {
    fontSize: 14,
    color: '#8B7355',
    fontWeight: '600',
    textAlign: 'right',
  },
  closingSection: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
  },
  closingText: {
    fontSize: 16,
    lineHeight: 26,
    color: '#333',
    marginBottom: 20,
  },
  signature: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8B7355',
    textAlign: 'right',
    fontStyle: 'italic',
  },
  actionsContainer: {
    paddingHorizontal: 20,
    marginTop: 10,
  },
  generateButton: {
    backgroundColor: '#8B7355',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  generateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 8,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#8B7355',
    backgroundColor: '#fff',
  },
  favoriteButtonActive: {
    backgroundColor: '#8B7355',
  },
  actionButtonText: {
    color: '#8B7355',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  actionButtonTextActive: {
    color: '#fff',
  },
});

