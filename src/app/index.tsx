import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { QUESTIONS } from '../data/questions';
import { QuizHeader } from '../components/QuizHeader';
import { OptionItem } from '../components/OptionItem';
import { ResultView } from '../components/ResultView';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const QUESTION_DURATION = 15;

export default function QuizScreen() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [wrongCount, setWrongCount] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(QUESTION_DURATION);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const currentQuestion = QUESTIONS[currentIndex];
  const isLastQuestion = currentIndex === QUESTIONS.length - 1;

  useEffect(() => {
    if (isFinished || isAnswered) {
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsAnswered(true);
          setWrongCount((w) => w + 1);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex, isAnswered, isFinished]);

  const handleSelectOption = (optionIndex: number) => {
    if (isAnswered) return;

    setSelectedOption(optionIndex);
    setIsAnswered(true);

    if (optionIndex === currentQuestion.correctAnswer) {
      setScore((prev) => prev + currentQuestion.points);
      setCorrectCount((prev) => prev + 1);
    } else {
      setWrongCount((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      setIsFinished(true);
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setSelectedOption(null);
    setIsAnswered(false);
    setTimeLeft(QUESTION_DURATION);
  };

  const handleRestartQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setCorrectCount(0);
    setWrongCount(0);
    setTimeLeft(QUESTION_DURATION);
    setIsFinished(false);
  };

  return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />

        {isFinished ? (
            <ResultView
                score={score}
                correctCount={correctCount}
                wrongCount={wrongCount}
                totalQuestions={QUESTIONS.length}
                onRestart={handleRestartQuiz}
            />
        ) : (
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
              <QuizHeader
                  currentIndex={currentIndex}
                  totalQuestions={QUESTIONS.length}
                  score={score}
                  timeLeft={timeLeft}
              />

              <View style={styles.questionCardWrapper}>
                <View style={styles.leftSnowBadge}>
                  <Ionicons name="snow" size={18} color="#FFFDF9" />
                </View>
                <View style={styles.starBadge}>
                  <Ionicons name="star" size={24} color="#FFD166" />
                </View>
                <View style={styles.questionCard}>
                  <Text style={styles.questionText}>{currentQuestion.question}</Text>
                </View>
              </View>

              <View style={styles.optionsContainer}>
                {currentQuestion.options.map((option, index) => (
                    <OptionItem
                        key={index}
                        letter={OPTION_LETTERS[index]}
                        text={option}
                        isSelected={selectedOption === index}
                        isCorrect={index === currentQuestion.correctAnswer}
                        isAnswered={isAnswered}
                        onPress={() => handleSelectOption(index)}
                    />
                ))}
              </View>

              <TouchableOpacity
                  activeOpacity={0.85}
                  disabled={!isAnswered}
                  onPress={handleNextQuestion}
                  style={[
                    styles.nextButton,
                    !isAnswered && styles.nextButtonDisabled,
                  ]}
              >
                <Text style={styles.nextButtonText}>
                  {isLastQuestion ? 'SONUCU GÖR' : 'SONRAKİ SORU'}
                </Text>
                <Ionicons name="arrow-forward" size={20} color="#FFFDF9" />
              </TouchableOpacity>
            </ScrollView>
        )}
      </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0B281E',
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 28,
    justifyContent: 'space-between',
  },
  questionCardWrapper: {
    position: 'relative',
    marginBottom: 24,
    marginTop: 6,
  },
  leftSnowBadge: {
    position: 'absolute',
    top: -10,
    left: 14,
    zIndex: 10,
    backgroundColor: '#2B6B56',
    borderRadius: 16,
    padding: 6,
    borderWidth: 1.5,
    borderColor: '#B7E4C7',
  },
  starBadge: {
    position: 'absolute',
    top: -12,
    right: 14,
    zIndex: 10,
    backgroundColor: '#D62828',
    borderRadius: 20,
    padding: 6,
    borderWidth: 2,
    borderColor: '#FFD166',
  },
  questionCard: {
    backgroundColor: '#FFFDF9',
    borderRadius: 22,
    minHeight: 155,
    paddingHorizontal: 22,
    paddingVertical: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2.5,
    borderColor: '#D62828',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },
  questionText: {
    color: '#0B281E',
    fontSize: 19,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 27,
  },
  optionsContainer: {
    marginBottom: 14,
  },
  nextButton: {
    flexDirection: 'row',
    backgroundColor: '#D62828',
    borderWidth: 1.5,
    borderColor: '#FFD166',
    paddingVertical: 16,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#D62828',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.45,
    shadowRadius: 8,
    elevation: 5,
  },
  nextButtonDisabled: {
    backgroundColor: '#1E4D3E',
    borderColor: '#2B6B56',
    shadowOpacity: 0,
    elevation: 0,
    opacity: 0.6,
  },
  nextButtonText: {
    color: '#FFFDF9',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
});