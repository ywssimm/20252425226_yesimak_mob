import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface QuizHeaderProps {
    currentIndex: number;
    totalQuestions: number;
    score: number;
    timeLeft: number;
}

export const QuizHeader: React.FC<QuizHeaderProps> = ({
                                                          currentIndex,
                                                          totalQuestions,
                                                          score,
                                                          timeLeft,
                                                      }) => {
    const progressPercentage = Math.round(((currentIndex + 1) / totalQuestions) * 100);
    const isLowTime = timeLeft <= 5;

    return (
        <View style={styles.container}>
            <View style={styles.topRow}>
                <View style={styles.questionTitleRow}>
                    <Ionicons name="snow" size={16} color="#FFD166" />
                    <Text style={styles.questionCounter}>
                        SORU {currentIndex + 1} / {totalQuestions}
                    </Text>
                </View>

                <View style={styles.rightStats}>
                    <View style={styles.scoreBadge}>
                        <Text style={styles.scoreLabel}>Puan: </Text>
                        <Text style={styles.scoreValue}>{score}</Text>
                    </View>

                    <View style={[styles.timerBadge, isLowTime && styles.timerBadgeDanger]}>
                        <Ionicons
                            name="timer-outline"
                            size={16}
                            color={isLowTime ? '#FF5964' : '#70E000'}
                        />
                        <Text style={[styles.timerText, isLowTime && styles.timerTextDanger]}>
                            {timeLeft}s
                        </Text>
                    </View>
                </View>
            </View>

            <View style={styles.progressTrack}>
                <View style={[styles.progressFill, { width: `${progressPercentage}%` }]}>
                    <Text style={styles.progressText}>{progressPercentage}%</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 22,
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    questionTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    questionCounter: {
        color: '#FFFDF9',
        fontSize: 15,
        fontWeight: '800',
        letterSpacing: 0.5,
    },
    rightStats: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    scoreBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 209, 102, 0.14)',
        borderWidth: 1,
        borderColor: 'rgba(255, 209, 102, 0.35)',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 12,
    },
    scoreLabel: {
        color: '#F3E9D2',
        fontSize: 14,
        fontWeight: '600',
    },
    scoreValue: {
        color: '#FFD166',
        fontSize: 15,
        fontWeight: '800',
    },
    timerBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(112, 224, 0, 0.14)',
        borderWidth: 1.5,
        borderColor: '#70E000',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 16,
        gap: 4,
    },
    timerBadgeDanger: {
        backgroundColor: 'rgba(214, 40, 40, 0.25)',
        borderColor: '#FF5964',
    },
    timerText: {
        color: '#70E000',
        fontSize: 14,
        fontWeight: '800',
    },
    timerTextDanger: {
        color: '#FF5964',
    },
    progressTrack: {
        height: 22,
        backgroundColor: '#163D30',
        borderRadius: 12,
        overflow: 'hidden',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#245947',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#38B000',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        minWidth: 42,
    },
    progressText: {
        color: '#FFFDF9',
        fontSize: 12,
        fontWeight: '800',
    },
});