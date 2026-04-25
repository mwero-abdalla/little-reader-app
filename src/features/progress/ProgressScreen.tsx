import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useProfiles, useProgress } from '../../context';
import { Card } from '../../components';

type ProgressScreenProps = {
  navigation: any;
};

export function ProgressScreen({ navigation }: ProgressScreenProps) {
  const { activeProfile } = useProfiles();
  const { progress, achievements, isLoading, refreshProgress } = useProgress();

  useEffect(() => {
    refreshProgress();
  }, []);

  if (!progress) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.loading}>Loading...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>My Progress</Text>
          {activeProfile && (
            <Text style={styles.welcome}>Great work, {activeProfile.name}! 📊</Text>
          )}
        </View>

        <View style={styles.statsGrid}>
          <Card style={[styles.statCard, { borderLeftColor: activeProfile?.color || '#f59e0b' }]}>
            <Text style={styles.statIcon}>📚</Text>
            <Text style={styles.statValue}>{progress.wordsRead}</Text>
            <Text style={styles.statLabel}>Words Read</Text>
          </Card>

          <Card style={[styles.statCard, { borderLeftColor: activeProfile?.color || '#f59e0b' }]}>
            <Text style={styles.statIcon}>📖</Text>
            <Text style={styles.statValue}>{progress.storiesCompleted}</Text>
            <Text style={styles.statLabel}>Stories Done</Text>
          </Card>

          <Card style={[styles.statCard, { borderLeftColor: activeProfile?.color || '#f59e0b' }]}>
            <Text style={styles.statIcon}>✏️</Text>
            <Text style={styles.statValue}>{progress.exercisesCompleted}</Text>
            <Text style={styles.statLabel}>Exercises</Text>
          </Card>

          <Card style={[styles.statCard, { borderLeftColor: activeProfile?.color || '#f59e0b' }]}>
            <Text style={styles.statIcon}>🔥</Text>
            <Text style={styles.statValue}>{progress.currentStreak}</Text>
            <Text style={styles.statLabel}>Day Streak</Text>
          </Card>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          {achievements.length === 0 ? (
            <Card style={styles.emptyAchievements}>
              <Text style={styles.emptyText}>Complete activities to unlock achievements!</Text>
            </Card>
          ) : (
            <View style={styles.achievementsList}>
              {achievements.map((achievement) => (
                <View key={achievement.id} style={styles.achievementCard}>
                  <View style={[styles.achievementBadge, { backgroundColor: activeProfile?.color || '#f59e0b' }]}>
                    <Text style={styles.achievementIcon}>
                      {achievement.type === 'first_story' ? '📕' :
                       achievement.type === 'ten_stories' ? '📚' :
                       achievement.type === 'first_exercise' ? '✏️' :
                       achievement.type === 'streak_3' ? '🔥' :
                       achievement.type === 'streak_7' ? '⭐' : '🏆'}
                    </Text>
                  </View>
                  <View style={styles.achievementInfo}>
                    <Text style={styles.achievementTitle}>{achievement.title}</Text>
                    <Text style={styles.achievementDesc}>{achievement.description}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Stats</Text>
          <Card style={styles.quickStatsCard}>
            <View style={styles.quickStatRow}>
              <Text style={styles.quickStatLabel}>Correct Answers</Text>
              <Text style={styles.quickStatValue}>{progress.exercisesCorrect}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.quickStatRow}>
              <Text style={styles.quickStatLabel}>Accuracy</Text>
              <Text style={styles.quickStatValue}>
                {progress.exercisesCompleted > 0
                  ? Math.round((progress.exercisesCorrect / progress.exercisesCompleted) * 100)
                  : 0}%
              </Text>
            </View>
          </Card>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf5ff',
  },
  content: {
    padding: 24,
    paddingBottom: 100,
  },
  loading: {
    textAlign: 'center',
    marginTop: 24,
    color: '#6b7280',
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  welcome: {
    fontSize: 16,
    color: '#6b7280',
    marginTop: 4,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 24,
  },
  statCard: {
    width: '47%',
    padding: 16,
    borderLeftWidth: 4,
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  statLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  emptyAchievements: {
    alignItems: 'center',
    padding: 24,
  },
  emptyText: {
    color: '#9ca3af',
    fontSize: 14,
  },
  achievementsList: {
    gap: 12,
  },
  achievementCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 'xl',
    padding: 16,
    gap: 12,
  },
  achievementBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  achievementIcon: {
    fontSize: 24,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  achievementDesc: {
    fontSize: 14,
    color: '#6b7280',
  },
  quickStatsCard: {
    padding: 0,
  },
  quickStatRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
  },
  quickStatLabel: {
    fontSize: 16,
    color: '#374151',
  },
  quickStatValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
  },
  divider: {
    height: 1,
    backgroundColor: '#e5e7eb',
  },
});

export default ProgressScreen;