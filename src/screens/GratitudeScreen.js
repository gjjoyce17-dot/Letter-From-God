import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  FlatList,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { ContentGenerator } from '../services/ContentGenerator';
import { StorageService } from '../services/StorageService';
import { ShareService } from '../services/ShareService';

export default function GratitudeScreen() {
  const [prompts, setPrompts] = useState([]);
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [journalEntry, setJournalEntry] = useState('');
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [expandedEntries, setExpandedEntries] = useState(new Set());
  const [expandedMonths, setExpandedMonths] = useState(new Set()); // Set of expanded month keys

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const allPrompts = ContentGenerator.generateGratitudePrompts();
    setPrompts(allPrompts);
    
    // Load saved entries
    const savedEntries = await StorageService.getGratitudeEntries();
    setEntries(savedEntries);
    
    // Select a random prompt initially
    const randomIndex = Math.floor(Math.random() * allPrompts.length);
    setSelectedPrompt(allPrompts[randomIndex]);
    setLoading(false);
  };

  // Set default to expand current month on load
  useEffect(() => {
    if (entriesByMonth.length > 0 && expandedMonths.size === 0) {
      // Expand the most recent month by default
      setExpandedMonths(new Set([entriesByMonth[0].key]));
    }
  }, [entriesByMonth]);

  // Group entries by month
  const entriesByMonth = useMemo(() => {
    const monthMap = new Map();
    
    entries.forEach(entry => {
      let entryDate;
      if (entry.timestamp) {
        entryDate = new Date(entry.timestamp);
      } else if (entry.date) {
        entryDate = new Date(entry.date);
        if (isNaN(entryDate.getTime())) {
          const parts = entry.date.split('/');
          if (parts.length === 3) {
            entryDate = new Date(parseInt(parts[2]), parseInt(parts[0]) - 1, parseInt(parts[1]));
          } else {
            entryDate = new Date();
          }
        }
      } else {
        entryDate = new Date();
      }
      
      const monthKey = `${entryDate.getFullYear()}-${String(entryDate.getMonth() + 1).padStart(2, '0')}`;
      const monthLabel = entryDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      
      if (!monthMap.has(monthKey)) {
        monthMap.set(monthKey, {
          key: monthKey,
          label: monthLabel,
          year: entryDate.getFullYear(),
          month: entryDate.getMonth() + 1,
          entries: [],
        });
      }
      monthMap.get(monthKey).entries.push(entry);
    });
    
    // Sort by date (newest first) and group entries by date within each month
    return Array.from(monthMap.values())
      .sort((a, b) => {
        if (a.year !== b.year) return b.year - a.year;
        return b.month - a.month;
      })
      .map(monthData => {
        // Group entries by date within month
        const dateGroups = new Map();
        monthData.entries.forEach(entry => {
          let entryDate;
          if (entry.timestamp) {
            entryDate = new Date(entry.timestamp);
          } else if (entry.date) {
            entryDate = new Date(entry.date);
            if (isNaN(entryDate.getTime())) {
              const parts = entry.date.split('/');
              if (parts.length === 3) {
                entryDate = new Date(parseInt(parts[2]), parseInt(parts[0]) - 1, parseInt(parts[1]));
              } else {
                entryDate = new Date();
              }
            }
          } else {
            entryDate = new Date();
          }
          
          const dateKey = entryDate.toISOString().split('T')[0];
          if (!dateGroups.has(dateKey)) {
            dateGroups.set(dateKey, {
              date: dateKey,
              dateObj: entryDate,
              entries: [],
            });
          }
          dateGroups.get(dateKey).entries.push(entry);
        });
        
        // Sort date groups by date (newest first)
        monthData.dateGroups = Array.from(dateGroups.values())
          .sort((a, b) => new Date(b.date) - new Date(a.date));
        
        return monthData;
      });
  }, [entries]);

  // Filter by search query if needed
  const filteredEntriesByMonth = useMemo(() => {
    if (searchQuery.trim() === '') {
      return entriesByMonth;
    }
    
    const query = searchQuery.toLowerCase();
    return entriesByMonth.map(monthData => {
      const filteredDateGroups = monthData.dateGroups.map(dateGroup => {
        const filteredEntries = dateGroup.entries.filter(entry =>
          entry.content.toLowerCase().includes(query) ||
          entry.prompt.toLowerCase().includes(query) ||
          entry.date.toLowerCase().includes(query)
        );
        return { ...dateGroup, entries: filteredEntries };
      }).filter(dateGroup => dateGroup.entries.length > 0);
      
      return {
        ...monthData,
        dateGroups: filteredDateGroups,
        entries: filteredDateGroups.flatMap(dg => dg.entries),
      };
    }).filter(monthData => monthData.entries.length > 0);
  }, [entriesByMonth, searchQuery]);

  const toggleMonthExpansion = useCallback((monthKey) => {
    setExpandedMonths(prev => {
      const newSet = new Set(prev);
      if (newSet.has(monthKey)) {
        newSet.delete(monthKey);
      } else {
        newSet.add(monthKey);
      }
      return newSet;
    });
  }, []);

  // Expand all months
  const expandAllMonths = useCallback(() => {
    const allMonthKeys = new Set(filteredEntriesByMonth.map(m => m.key));
    setExpandedMonths(allMonthKeys);
  }, [filteredEntriesByMonth]);

  // Collapse all months
  const collapseAllMonths = useCallback(() => {
    setExpandedMonths(new Set());
  }, []);

  const toggleEntryExpansion = useCallback((entryId) => {
    setExpandedEntries(prev => {
      const newSet = new Set(prev);
      if (newSet.has(entryId)) {
        newSet.delete(entryId);
      } else {
        newSet.add(entryId);
      }
      return newSet;
    });
  }, []);

  const isEntryExpanded = useCallback((entryId) => {
    return expandedEntries.has(entryId);
  }, [expandedEntries]);

  // Footer component for FlatList - stable version to prevent flickering

  const formatDate = (dateString) => {
    // Try to parse the date - handle both ISO string and locale date string
    let date;
    if (dateString.includes('T') || dateString.includes('-')) {
      // ISO format
      date = new Date(dateString);
    } else {
      // Try parsing locale date string (MM/DD/YYYY or similar)
      date = new Date(dateString);
      // If invalid, try alternative parsing
      if (isNaN(date.getTime())) {
        // Try parsing as MM/DD/YYYY
        const parts = dateString.split('/');
        if (parts.length === 3) {
          date = new Date(parseInt(parts[2]), parseInt(parts[0]) - 1, parseInt(parts[1]));
        } else {
          date = new Date();
        }
      }
    }
    
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    // Reset time for comparison
    const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const yesterdayOnly = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate());
    
    if (dateOnly.getTime() === todayOnly.getTime()) {
      return 'Today';
    } else if (dateOnly.getTime() === yesterdayOnly.getTime()) {
      return 'Yesterday';
    } else {
      // Format as "Month Day, Year" or "Month Day" if current year
      const options = { month: 'short', day: 'numeric' };
      if (date.getFullYear() !== today.getFullYear()) {
        options.year = 'numeric';
      }
      return date.toLocaleDateString('en-US', options);
    }
  };


  const saveEntry = async () => {
    if (!journalEntry.trim()) {
      Alert.alert('Empty Entry', 'Please write something before saving.');
      return;
    }

    const newEntry = {
      id: Date.now().toString(),
      prompt: selectedPrompt,
      content: journalEntry,
      date: new Date().toLocaleDateString(),
      timestamp: new Date().toISOString(),
    };

    const updatedEntries = [newEntry, ...entries];
    setEntries(updatedEntries);
    
    // Auto-expand current month when new entry is added
    const now = new Date();
    const currentMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    setExpandedMonths(prev => new Set([...prev, currentMonthKey]));
    
    // Save to storage
    await StorageService.saveGratitudeEntries(updatedEntries);
    
    setJournalEntry('');
    Alert.alert('Saved', 'Your gratitude entry has been saved.');
  };

  const shareEntry = async (entry) => {
    const text = `${entry.prompt}\n\n${entry.content}\n\n— ${entry.date}\n\nShared from Letter From God App`;
    await ShareService.shareText(text);
  };

  const selectNewPrompt = () => {
    const availablePrompts = prompts.filter(p => p !== selectedPrompt);
    const randomIndex = Math.floor(Math.random() * availablePrompts.length);
    setSelectedPrompt(availablePrompts[randomIndex]);
    setJournalEntry('');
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

  const renderListHeader = () => (
    <>
      <LinearGradient
        colors={['#8B7355', '#9B8365']}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Gratitude Journal</Text>
        <Text style={styles.headerSubtitle}>Reflect on God's blessings</Text>
      </LinearGradient>

      <View style={styles.promptContainer}>
        <View style={styles.promptCard}>
          <View style={styles.promptHeader}>
            <Ionicons name="heart" size={24} color="#8B7355" />
            <Text style={styles.promptLabel}>Today's Prompt</Text>
          </View>
          <Text style={styles.promptText}>{selectedPrompt}</Text>
          <TouchableOpacity
            style={styles.newPromptButton}
            onPress={selectNewPrompt}
          >
            <Ionicons name="refresh" size={16} color="#8B7355" />
            <Text style={styles.newPromptButtonText}>New Prompt</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.journalContainer}>
        <Text style={styles.journalLabel}>Your Reflection</Text>
        <TextInput
          style={styles.journalInput}
          placeholder="Write your thoughts here..."
          placeholderTextColor="#999"
          multiline
          numberOfLines={8}
          value={journalEntry}
          onChangeText={setJournalEntry}
          textAlignVertical="top"
        />
        <TouchableOpacity
          style={[styles.saveButton, !journalEntry.trim() && styles.saveButtonDisabled]}
          onPress={saveEntry}
          disabled={!journalEntry.trim()}
        >
          <Ionicons name="bookmark" size={20} color="#fff" />
          <Text style={styles.saveButtonText}>Save Entry</Text>
        </TouchableOpacity>
      </View>

      {entries.length > 0 && (
        <View style={styles.entriesContainer}>
          <View style={styles.entriesHeader}>
            <View style={styles.entriesHeaderLeft}>
              <View style={styles.entriesTitleContainer}>
                <Ionicons name="book-outline" size={24} color="#8B7355" style={styles.entriesTitleIcon} />
                <Text style={styles.entriesTitle}>
                  Your Journal
                </Text>
              </View>
              <Text style={styles.entriesCount}>
                {entries.length.toLocaleString()} total {entries.length === 1 ? 'entry' : 'entries'}
              </Text>
            </View>
            <View style={styles.entriesActions}>
              <TouchableOpacity 
                style={[styles.searchButton, showSearch && styles.searchButtonActive]}
                onPress={() => {
                  setShowSearch(!showSearch);
                  if (showSearch) {
                    setSearchQuery('');
                  }
                }}
                activeOpacity={0.7}
              >
                <Ionicons name={showSearch ? "close-circle" : "search"} size={22} color={showSearch ? "#fff" : "#8B7355"} />
              </TouchableOpacity>
            </View>
          </View>

          {showSearch && (
            <View style={styles.searchContainer}>
              <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search all entries..."
                placeholderTextColor="#999"
                value={searchQuery}
                onChangeText={(text) => {
                  setSearchQuery(text);
                }}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity 
                  onPress={() => {
                    setSearchQuery('');
                  }}
                  activeOpacity={0.7}
                >
                  <Ionicons name="close-circle" size={22} color="#999" />
                </TouchableOpacity>
              )}
            </View>
          )}

          {/* Expand/Collapse All Buttons */}
          {filteredEntriesByMonth.length > 0 && (
            <View style={styles.expandCollapseContainer}>
              <TouchableOpacity
                style={styles.expandCollapseButton}
                onPress={expandAllMonths}
                activeOpacity={0.7}
              >
                <Ionicons name="chevron-down-circle-outline" size={18} color="#8B7355" />
                <Text style={styles.expandCollapseText}>Expand All</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.expandCollapseButton}
                onPress={collapseAllMonths}
                activeOpacity={0.7}
              >
                <Ionicons name="chevron-up-circle-outline" size={18} color="#8B7355" />
                <Text style={styles.expandCollapseText}>Collapse All</Text>
              </TouchableOpacity>
            </View>
          )}
          
        </View>
      )}
    </>
  );

  const renderMonthSection = (monthData) => {
    const isExpanded = expandedMonths.has(monthData.key);
    
    return (
      <View key={monthData.key} style={styles.monthSection}>
        <TouchableOpacity
          style={styles.monthHeader}
          onPress={() => toggleMonthExpansion(monthData.key)}
          activeOpacity={0.7}
        >
          <View style={styles.monthHeaderLeft}>
            <Ionicons 
              name={isExpanded ? "chevron-down" : "chevron-forward"} 
              size={20} 
              color="#8B7355" 
            />
            <View style={styles.monthHeaderContent}>
              <Text style={styles.monthHeaderTitle}>{monthData.label}</Text>
              <Text style={styles.monthHeaderCount}>
                {monthData.entries.length} {monthData.entries.length === 1 ? 'entry' : 'entries'}
              </Text>
            </View>
          </View>
          <Ionicons 
            name={isExpanded ? "chevron-up" : "chevron-down"} 
            size={20} 
            color="#8B7355" 
          />
        </TouchableOpacity>

        {isExpanded && (
          <View style={styles.monthContent}>
            {monthData.dateGroups.map((dateGroup) => (
              <View key={dateGroup.date} style={styles.dateSection}>
                <View style={styles.dateHeaderContainer}>
                  <View style={styles.dateHeaderContent}>
                    <View style={styles.dateIconContainer}>
                      <Ionicons name="calendar" size={16} color="#fff" />
                    </View>
                    <Text style={styles.dateLabel}>{formatDate(dateGroup.date)}</Text>
                    <Text style={styles.dateEntryCount}>
                      ({dateGroup.entries.length} {dateGroup.entries.length === 1 ? 'entry' : 'entries'})
                    </Text>
                  </View>
                </View>

                {dateGroup.entries.map((entry) => {
                  const isEntryExpanded = expandedEntries.has(entry.id);
                  const contentPreview = entry.content.length > 200 && !isEntryExpanded 
                    ? entry.content.substring(0, 200) + '...' 
                    : entry.content;
                  
                  return (
                    <View key={entry.id} style={styles.entryCard}>
                      <View style={styles.entryCardInner}>
                        <View style={styles.entryHeader}>
                          <View style={styles.entryHeaderLeft}>
                            <View style={styles.promptBadge}>
                              <Ionicons name="bulb-outline" size={14} color="#8B7355" />
                              <Text style={styles.promptBadgeText} numberOfLines={1}>
                                {entry.prompt.length > 40 ? entry.prompt.substring(0, 40) + '...' : entry.prompt}
                              </Text>
                            </View>
                          </View>
                          <TouchableOpacity 
                            style={styles.shareButton}
                            onPress={() => shareEntry(entry)}
                            activeOpacity={0.7}
                          >
                            <Ionicons name="share-social-outline" size={20} color="#8B7355" />
                          </TouchableOpacity>
                        </View>
                        
                        <View style={styles.entryContentContainer}>
                          <Text style={styles.entryContent} numberOfLines={isEntryExpanded ? undefined : 5}>
                            {contentPreview}
                          </Text>
                        </View>
                        
                        <View style={styles.entryFooter}>
                          <View style={styles.entryTimeContainer}>
                            <Ionicons name="time-outline" size={14} color="#999" />
                            <Text style={styles.entryTime}>
                              {formatDate(entry.timestamp || entry.date)}
                            </Text>
                          </View>
                          {entry.content.length > 200 && (
                            <TouchableOpacity 
                              style={styles.expandButton}
                              onPress={() => toggleEntryExpansion(entry.id)}
                              activeOpacity={0.7}
                            >
                              <Text style={styles.expandButtonText}>
                                {isEntryExpanded ? 'Show Less' : 'Read More'}
                              </Text>
                              <Ionicons 
                                name={isEntryExpanded ? "chevron-up" : "chevron-down"} 
                                size={16} 
                                color="#8B7355" 
                              />
                            </TouchableOpacity>
                          )}
                        </View>
                      </View>
                    </View>
                  );
                })}
              </View>
            ))}
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredEntriesByMonth}
        keyExtractor={(item) => item.key}
        ListHeaderComponent={renderListHeader}
        renderItem={({ item }) => renderMonthSection(item)}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={true}
        ListEmptyComponent={
          entries.length === 0 ? (
            <View style={styles.noEntriesContainer}>
              <Ionicons name="journal-outline" size={64} color="#d0d0d0" />
              <Text style={styles.noEntriesText}>No entries yet</Text>
              <Text style={styles.noEntriesSubtext}>
                Start writing your first entry above
              </Text>
            </View>
          ) : searchQuery ? (
            <View style={styles.noEntriesContainer}>
              <Ionicons name="search-outline" size={64} color="#d0d0d0" />
              <Text style={styles.noEntriesText}>No entries found</Text>
              <Text style={styles.noEntriesSubtext}>
                Try a different search term
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  contentContainer: {
    paddingBottom: 40,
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
  promptContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  promptCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  promptHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  promptLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8B7355',
    marginLeft: 8,
  },
  promptText: {
    fontSize: 18,
    lineHeight: 26,
    color: '#333',
    marginBottom: 16,
  },
  newPromptButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  newPromptButtonText: {
    color: '#8B7355',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  journalContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  journalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  journalInput: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    fontSize: 16,
    lineHeight: 26,
    color: '#333',
    minHeight: 160,
    textAlignVertical: 'top',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  saveButton: {
    backgroundColor: '#8B7355',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 14,
    shadowColor: '#8B7355',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  saveButtonDisabled: {
    backgroundColor: '#ccc',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  entriesContainer: {
    paddingHorizontal: 20,
    marginTop: 32,
    marginBottom: 8,
  },
  entriesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  entriesHeaderLeft: {
    flex: 1,
  },
  entriesTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  entriesActions: {
    flexDirection: 'row',
    gap: 10,
  },
  entriesTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  entriesTitleIcon: {
    marginRight: 8,
  },
  searchButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#f8f6f3',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e8e0d8',
  },
  searchButtonActive: {
    backgroundColor: '#8B7355',
    borderColor: '#8B7355',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    minHeight: 48,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
    color: '#333',
  },
  footerContainer: {
    paddingVertical: 24,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerProgressText: {
    fontSize: 13,
    color: '#999',
    marginBottom: 12,
    fontWeight: '500',
  },
  loadMoreButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 25,
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#8B7355',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    gap: 8,
  },
  loadMoreButtonDisabled: {
    opacity: 0.6,
  },
  loadMoreText: {
    fontSize: 15,
    color: '#8B7355',
    fontWeight: '600',
  },
  loadingIndicator: {
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  endOfListIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    gap: 8,
  },
  endOfListText: {
    fontSize: 14,
    color: '#8B7355',
    fontWeight: '600',
  },
  noResultsContainer: {
    padding: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyStateIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f8f6f3',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyStateText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#666',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  dateGroup: {
    marginTop: 24,
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  dateHeaderContainer: {
    backgroundColor: '#8B7355',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    shadowColor: '#8B7355',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  dateHeaderContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  dateLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: 0.5,
    marginRight: 8,
  },
  dateEntryCount: {
    fontSize: 12,
    color: '#fff',
    opacity: 0.8,
    fontWeight: '500',
  },
  expandCollapseContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
    marginBottom: 16,
  },
  expandCollapseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    backgroundColor: '#f8f6f3',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e8e0d8',
    gap: 6,
  },
  expandCollapseText: {
    fontSize: 13,
    color: '#8B7355',
    fontWeight: '600',
  },
  monthSection: {
    marginBottom: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  monthHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#f8f6f3',
    borderBottomWidth: 1,
    borderBottomColor: '#e8e0d8',
  },
  monthHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  monthHeaderContent: {
    flex: 1,
  },
  monthHeaderTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  monthHeaderCount: {
    fontSize: 13,
    color: '#8B7355',
    fontWeight: '600',
  },
  monthContent: {
    padding: 12,
  },
  dateSection: {
    marginBottom: 16,
  },
  noEntriesContainer: {
    padding: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noEntriesText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#666',
    marginTop: 20,
    marginBottom: 8,
  },
  noEntriesSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  entryCard: {
    marginBottom: 12,
  },
  entryCardInner: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  entryHeaderLeft: {
    flex: 1,
    marginRight: 12,
  },
  promptBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f6f3',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#e8e0d8',
  },
  promptBadgeText: {
    fontSize: 13,
    color: '#8B7355',
    fontWeight: '600',
    marginLeft: 8,
    flex: 1,
  },
  shareButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f8f6f3',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e8e0d8',
  },
  entryContentContainer: {
    marginBottom: 16,
    minHeight: 60,
  },
  entryContent: {
    fontSize: 16,
    lineHeight: 26,
    color: '#444',
    letterSpacing: 0.2,
    fontWeight: '400',
  },
  entryFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  entryTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  entryTime: {
    fontSize: 12,
    color: '#999',
    marginLeft: 6,
    fontWeight: '500',
  },
  expandButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 6,
    paddingHorizontal: 10,
    backgroundColor: '#f8f6f3',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e8e0d8',
  },
  expandButtonText: {
    fontSize: 13,
    color: '#8B7355',
    fontWeight: '600',
    marginRight: 6,
  },
  entriesCount: {
    fontSize: 13,
    color: '#8B7355',
    fontWeight: '500',
    marginTop: 2,
  },
  viewAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: '#f8f6f3',
    borderRadius: 12,
    marginTop: 8,
    marginBottom: 8,
    borderWidth: 1.5,
    borderColor: '#8B7355',
    shadowColor: '#8B7355',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  viewAllButtonText: {
    fontSize: 15,
    color: '#8B7355',
    fontWeight: '700',
    marginRight: 8,
    letterSpacing: 0.3,
  },
  minimizeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginTop: 8,
    marginBottom: 8,
  },
  minimizeButtonText: {
    fontSize: 14,
    color: '#8B7355',
    fontWeight: '600',
    marginRight: 6,
  },
  loadingContainer: {
    padding: 20,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
});

