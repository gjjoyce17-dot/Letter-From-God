import * as Sharing from 'expo-sharing';
import * as Clipboard from 'expo-clipboard';
import { Alert } from 'react-native';

export class ShareService {
  /**
   * Copy text to clipboard
   */
  static async copyToClipboard(text, successMessage = 'Copied to clipboard!') {
    try {
      await Clipboard.setStringAsync(text);
      Alert.alert('Success', successMessage);
      return true;
    } catch (error) {
      console.error('Error copying to clipboard:', error);
      Alert.alert('Error', 'Failed to copy to clipboard');
      return false;
    }
  }

  /**
   * Share text content
   */
  static async shareText(text, title = 'Share') {
    try {
      const isAvailable = await Sharing.isAvailableAsync();
      if (!isAvailable) {
        // Fallback to clipboard if sharing not available
        return await this.copyToClipboard(text, 'Content copied to clipboard!');
      }

      // For now, we'll use clipboard as sharing text directly isn't supported
      // In a full implementation, you might want to create an image or PDF
      return await this.copyToClipboard(text, 'Content copied! You can now paste it anywhere.');
    } catch (error) {
      console.error('Error sharing:', error);
      Alert.alert('Error', 'Failed to share content');
      return false;
    }
  }

  /**
   * Format letter for sharing
   */
  static formatLetterForSharing(letter, userName = 'Beloved Child') {
    let text = `A Letter From God - For ${userName}\n\n`;
    text += `${letter.opening}\n\n`;
    text += `Scripture:\n`;
    letter.scriptures.forEach(verse => {
      text += `"${verse.text}"\n— ${verse.reference}\n\n`;
    });
    text += `${letter.encouragement}\n\n`;
    text += `${letter.closing}\n\n`;
    text += `— Your Heavenly Father\n\n`;
    text += `Shared from Letter From God App`;
    return text;
  }

  /**
   * Format affirmation for sharing
   */
  static formatAffirmationForSharing(affirmation) {
    return `"${affirmation.text}"\n— ${affirmation.verse}\n\nShared from Letter From God App`;
  }

  /**
   * Format verse for sharing
   */
  static formatVerseForSharing(verse) {
    return `"${verse.text}"\n— ${verse.reference}\n\nShared from Letter From God App`;
  }

  /**
   * Format promise for sharing
   */
  static formatPromiseForSharing(promise) {
    let text = `My Promise:\n${promise.commitment}\n\n`;
    text += `Scripture:\n"${promise.verse.text}"\n— ${promise.verse.reference}\n\n`;
    text += `Reflection:\n${promise.reflection}\n\n`;
    text += `Shared from Letter From God App`;
    return text;
  }
}

