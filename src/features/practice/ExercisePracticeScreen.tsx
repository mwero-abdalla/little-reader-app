import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useProfiles, useStories, useExercises, useProgress } from '../../context';
import { Button } from '../../components';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList, Exercise } from '../../types';

type ExercisePracticeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ExercisePractice'>;
  route: RouteProp<RootStackParamList, 'ExercisePractice'>;
};

export function ExercisePracticeScreen({ navigation, route }: ExercisePracticeScreenProps) {
  const { storyId } = route.params;
  const { getStoryById } = useStories();
  const { getExercisesForStory, refreshExercises } = useExercises();
  const { incrementExercisesCompleted } = useProgress();
  const { activeProfile } = useProfiles();

  const story = getStoryById(storyId);
  const allExercises = getExercisesForStory(storyId);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const currentExercise = allExercises[currentIndex];

  useEffect(() => {
    refreshExercises();
  }, []);

  if (!currentExercise) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.errorText}>No exercises available</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backLink}>Go back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const handleSelectAnswer = (answer: string) => {
    if (showResult) return;
    
    setSelectedAnswer(answer);
    const correct = answer === currentExercise.answer;
    setIsCorrect(correct);
    setShowResult(true);
    
    if (correct) {
      setScore(score + 1);
    }
  };

  const handleNext = async () => {
    await incrementExercisesCompleted(isCorrect || false);
    
    if (currentIndex < allExercises.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setIsCorrect(null);
      setShowResult(false);
    } else {
      navigation.goBack();
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'fill_blank': return 'Fill in the Blank';
      case 'match': return 'Match the Meaning';
      case 'pronunciation': return 'Pronunciation';
      default: return type;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backText}>← Exit</Text>
        </TouchableOpacity>

        <View style={styles.progress}>
          <Text style={styles.progressText}>
            Question {currentIndex + 1} of {allExercises.length}
          </Text>
          <Text style={styles.scoreText}>Score: {score}</Text>
        </View>

        <View style={styles.exerciseCard}>
          <View style={[styles.typeBadge, { backgroundColor: activeProfile?.color || '#f59e0b' }]}>
            <Text style={styles.typeBadgeText}>{getTypeLabel(currentExercise.type)}</Text>
          </View>
          
          <Text style={styles.question}>{currentExercise.question}</Text>

          <View style={styles.options}>
            {currentExercise.options?.map((option, index) => {
              let optionStyle = styles.option;
              let textStyle = styles.optionText;
              
              if (showResult) {
                if (option === currentExercise.answer) {
                  optionStyle = styles.optionCorrect;
                  textStyle = styles.optionCorrectText;
                } else if (option === selectedAnswer && !isCorrect) {
                  optionStyle = styles.optionWrong;
                  textStyle = styles.optionWrongText;
                }
              } else if (selectedAnswer === option) {
                optionStyle = styles.optionSelected;
              }

              return (
                <TouchableOpacity
                  key={index}
                  style={[optionStyle, { borderColor: activeProfile?.color || '#f59e0b' }]}
                  onPress={() => handleSelectAnswer(option)}
                  disabled={showResult}
                >
                  <Text style={textStyle}>{option}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {showResult && (
            <View style={styles.feedback}>
              <Text style={styles.feedbackIcon}>{isCorrect ? '🎉' : '💪'}</Text>
              <Text style={[styles.feedbackText, isCorrect ? styles.feedbackCorrect : styles.feedbackWrong]}>
                {isCorrect ? 'Correct!' : 'Not quite! Try again next time.'}
              </Text>
            </View>
          )}
        </View>

        {showResult && (
          <Button
            title={currentIndex < allExercises.length - 1 ? 'Next Question' : 'Finish'}
            onPress={handleNext}
            size="lg"
            style={styles.nextButton}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf5ff',
  },
  content: {
    flex: 1,
    padding: 24,
  },
  backButton: {
    marginBottom: 16,
  },
  backText: {
    fontSize: 16,
    color: '#f59e0b',
  },
  progress: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  progressText: {
    fontSize: 14,
    color: '#6b7280',
  },
  scoreText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f59e0b',
  },
  exerciseCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderRadius: '2xl',
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  typeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 'xl',
    marginBottom: 16,
  },
  typeBadgeText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 12,
  },
  question: {
    fontSize: 22,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 24,
    lineHeight: 30,
  },
  options: {
    gap: 12,
  },
  option: {
    backgroundColor: '#ffffff',
    borderWidth: 2,
    borderColor: '#e5e7eb',
    borderRadius: 'xl',
    padding: 16,
    marginBottom: 12,
  },
  optionSelected: {
    backgroundColor: '#fef3c7',
    borderColor: '#f59e0b',
    borderWidth: 2,
    borderRadius: 'xl',
    padding: 16,
    marginBottom: 12,
  },
  optionCorrect: {
    backgroundColor: '#dcfce7',
    borderColor: '#22c55e',
    borderWidth: 2,
    borderRadius: 'xl',
    padding: 16,
    marginBottom: 12,
  },
  optionWrong: {
    backgroundColor: '#fee2e2',
    borderColor: '#ef4444',
    borderWidth: 2,
    borderRadius: 'xl',
    padding: 16,
    marginBottom: 12,
  },
  optionText: {
    fontSize: 16,
    color: '#374151',
    textAlign: 'center',
  },
  optionCorrectText: {
    fontSize: 16,
    color: '#16a34a',
    textAlign: 'center',
    fontWeight: '600',
  },
  optionWrongText: {
    fontSize: 16,
    color: '#dc2626',
    textAlign: 'center',
    fontWeight: '600',
  },
  feedback: {
    alignItems: 'center',
    marginTop: 24,
    padding: 16,
    borderRadius: 'xl',
    backgroundColor: '#f9fafb',
  },
  feedbackIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  feedbackText: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  feedbackCorrect: {
    color: '#16a34a',
  },
  feedbackWrong: {
    color: '#dc2626',
  },
  nextButton: {
    marginTop: 24,
  },
  errorText: {
    color: '#ef4444',
    fontSize: 16,
    textAlign: 'center',
  },
  backLink: {
    color: '#f59e0b',
    fontSize: 16,
    textAlign: 'center',
    marginTop: 16,
  },
});

export default ExercisePracticeScreen;