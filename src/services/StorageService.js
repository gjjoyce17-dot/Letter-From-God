import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  GRATITUDE_ENTRIES: '@letter_from_god:gratitude_entries',
  USER_NAME: '@letter_from_god:user_name',
  SELECTED_PROMISES: '@letter_from_god:selected_promises',
  FAVORITE_LETTERS: '@letter_from_god:favorite_letters',
  FAVORITE_AFFIRMATIONS: '@letter_from_god:favorite_affirmations',
  FAVORITE_VERSES: '@letter_from_god:favorite_verses',
  LAST_DAILY_VERSE_DATE: '@letter_from_god:last_daily_verse_date',
  LAST_DAILY_VERSE: '@letter_from_god:last_daily_verse',
  LANGUAGE: '@letter_from_god:language',
};

export class StorageService {
  // Gratitude Entries
  static async getGratitudeEntries() {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.GRATITUDE_ENTRIES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading gratitude entries:', error);
      return [];
    }
  }

  static async saveGratitudeEntries(entries) {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.GRATITUDE_ENTRIES, JSON.stringify(entries));
      return true;
    } catch (error) {
      console.error('Error saving gratitude entries:', error);
      return false;
    }
  }

  // User Name
  static async getUserName() {
    try {
      const name = await AsyncStorage.getItem(STORAGE_KEYS.USER_NAME);
      return name || 'Beloved Child';
    } catch (error) {
      console.error('Error loading user name:', error);
      return 'Beloved Child';
    }
  }

  static async saveUserName(name) {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER_NAME, name);
      return true;
    } catch (error) {
      console.error('Error saving user name:', error);
      return false;
    }
  }

  // Selected Promises
  static async getSelectedPromises() {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.SELECTED_PROMISES);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading selected promises:', error);
      return [];
    }
  }

  static async saveSelectedPromises(promiseIds) {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.SELECTED_PROMISES, JSON.stringify(promiseIds));
      return true;
    } catch (error) {
      console.error('Error saving selected promises:', error);
      return false;
    }
  }

  // Favorites
  static async getFavoriteLetters() {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITE_LETTERS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading favorite letters:', error);
      return [];
    }
  }

  static async addFavoriteLetter(letter) {
    try {
      const favorites = await this.getFavoriteLetters();
      const newFavorite = { ...letter, id: Date.now().toString(), savedAt: new Date().toISOString() };
      favorites.push(newFavorite);
      await AsyncStorage.setItem(STORAGE_KEYS.FAVORITE_LETTERS, JSON.stringify(favorites));
      return true;
    } catch (error) {
      console.error('Error saving favorite letter:', error);
      return false;
    }
  }

  static async removeFavoriteLetter(letterId) {
    try {
      const favorites = await this.getFavoriteLetters();
      const filtered = favorites.filter(f => f.id !== letterId);
      await AsyncStorage.setItem(STORAGE_KEYS.FAVORITE_LETTERS, JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Error removing favorite letter:', error);
      return false;
    }
  }

  static async getFavoriteAffirmations() {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEYS.FAVORITE_AFFIRMATIONS);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error loading favorite affirmations:', error);
      return [];
    }
  }

  static async toggleFavoriteAffirmation(affirmation) {
    try {
      const favorites = await this.getFavoriteAffirmations();
      const exists = favorites.find(f => f.id === affirmation.id);
      
      if (exists) {
        const filtered = favorites.filter(f => f.id !== affirmation.id);
        await AsyncStorage.setItem(STORAGE_KEYS.FAVORITE_AFFIRMATIONS, JSON.stringify(filtered));
        return false; // Removed
      } else {
        favorites.push({ ...affirmation, savedAt: new Date().toISOString() });
        await AsyncStorage.setItem(STORAGE_KEYS.FAVORITE_AFFIRMATIONS, JSON.stringify(favorites));
        return true; // Added
      }
    } catch (error) {
      console.error('Error toggling favorite affirmation:', error);
      return null;
    }
  }

  // Daily Verse
  static async getDailyVerse() {
    try {
      const lastDate = await AsyncStorage.getItem(STORAGE_KEYS.LAST_DAILY_VERSE_DATE);
      const today = new Date().toDateString();
      
      if (lastDate === today) {
        const verse = await AsyncStorage.getItem(STORAGE_KEYS.LAST_DAILY_VERSE);
        return verse ? JSON.parse(verse) : null;
      }
      return null;
    } catch (error) {
      console.error('Error loading daily verse:', error);
      return null;
    }
  }

  static async saveDailyVerse(verse) {
    try {
      const today = new Date().toDateString();
      await AsyncStorage.setItem(STORAGE_KEYS.LAST_DAILY_VERSE_DATE, today);
      await AsyncStorage.setItem(STORAGE_KEYS.LAST_DAILY_VERSE, JSON.stringify(verse));
      return true;
    } catch (error) {
      console.error('Error saving daily verse:', error);
      return false;
    }
  }

  // Language Preference
  static async getLanguage() {
    try {
      const language = await AsyncStorage.getItem(STORAGE_KEYS.LANGUAGE);
      return language || 'en';
    } catch (error) {
      console.error('Error loading language:', error);
      return 'en';
    }
  }

  static async saveLanguage(language) {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.LANGUAGE, language);
      return true;
    } catch (error) {
      console.error('Error saving language:', error);
      return false;
    }
  }

  // Clear all data (for testing/reset)
  static async clearAll() {
    try {
      await AsyncStorage.multiRemove(Object.values(STORAGE_KEYS));
      return true;
    } catch (error) {
      console.error('Error clearing storage:', error);
      return false;
    }
  }
}

