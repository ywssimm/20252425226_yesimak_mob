import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ResultViewProps {
    score: number;
    correctCount: number;
    wrongCount: number;
    totalQuestions: number;
    onRestart: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({
                                                          score,
                                                          correctCount,
                                                          wrongCount,
                                                          totalQuestions,
                                                          onRestart,
                                                      }) => {
    const successRate = Math.round((correctCount / totalQuestions) * 100);

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <View style={styles.trophyCircle}>
                    <Ionicons name="gift" size={44} color="#FFD166" />
                </View>

                <Text style={styles.title}>Sihirdar Testi Tamamlandı!</Text>
                <Text style={styles.subtitle}>Yılbaşı Özel LoL Performans Özetin</Text>

                <View style={styles.scoreBox}>
                    <Text style={styles.scoreTitle}>TOPLAM PUAN</Text>
                    <Text style={styles.scoreBig}>{score}</Text>
                </View>

                <View style={styles.statsRow}>
                    <View style={[styles.statBox, styles.correctBox]}>
                        <Ionicons name="checkmark-circle" size={24} color="#70E000" />
                        <Text style={styles.statNumber}>{correctCount}</Text>
                        <Text style={styles.statLabel}>Doğru</Text>
                    </View>

                    <View style={[styles.statBox, styles.wrongBox]}>
                        <Ionicons name="close-circle" size={24} color="#E63946" />
                        <Text style={styles.statNumber}>{wrongCount}</Text>
                        <Text style={styles.statLabel}>Yanlış / Boş</Text>
                    </View>

                    <View style={[styles.statBox, styles.rateBox]}>
                        <Ionicons name="sparkles" size={24} color="#FFD166" />
                        <Text style={styles.statNumber}>%{successRate}</Text>
                        <Text style={styles.statLabel}>Başarı</Text>
                    </View>
                </View>

                <TouchableOpacity
                    activeOpacity={0.85}
                    style={styles.restartButton}
                    onPress={onRestart}
                >
                    <Ionicons name="refresh" size={20} color="#FFFDF9" />
                    <Text style={styles.restartButtonText}>Tekrar Çöz</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    card: {
        backgroundColor: '#133B2E',
        borderRadius: 26,
        padding: 26,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#D62828',
    },
    trophyCircle: {
        width: 82,
        height: 82,
        borderRadius: 41,
        backgroundColor: 'rgba(214, 40, 40, 0.22)',
        borderWidth: 1.5,
        borderColor: '#FFD166',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 14,
    },
    title: {
        color: '#FFFDF9',
        fontSize: 23,
        fontWeight: '800',
        marginBottom: 4,
        textAlign: 'center',
    },
    subtitle: {
        color: '#B7E4C7',
        fontSize: 14,
        marginBottom: 20,
    },
    scoreBox: {
        width: '100%',
        backgroundColor: '#0B281E',
        borderRadius: 18,
        paddingVertical: 16,
        alignItems: 'center',
        marginBottom: 18,
        borderWidth: 1.5,
        borderColor: '#2B6B56',
    },
    scoreTitle: {
        color: '#B7E4C7',
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 1,
        marginBottom: 4,
    },
    scoreBig: {
        color: '#FFD166',
        fontSize: 38,
        fontWeight: '900',
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        gap: 10,
        marginBottom: 24,
    },
    statBox: {
        flex: 1,
        backgroundColor: '#0B281E',
        borderRadius: 16,
        paddingVertical: 14,
        alignItems: 'center',
        borderWidth: 1.5,
    },
    correctBox: {
        borderColor: 'rgba(112, 224, 0, 0.5)',
    },
    wrongBox: {
        borderColor: 'rgba(230, 57, 70, 0.55)',
    },
    rateBox: {
        borderColor: 'rgba(255, 209, 102, 0.5)',
    },
    statNumber: {
        color: '#FFFDF9',
        fontSize: 18,
        fontWeight: '800',
        marginTop: 6,
    },
    statLabel: {
        color: '#B7E4C7',
        fontSize: 11,
        fontWeight: '600',
        marginTop: 2,
    },
    restartButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#D62828',
        borderWidth: 1.5,
        borderColor: '#FFD166',
        width: '100%',
        paddingVertical: 16,
        borderRadius: 28,
        gap: 8,
    },
    restartButtonText: {
        color: '#FFFDF9',
        fontSize: 16,
        fontWeight: '800',
        letterSpacing: 0.5,
    },
});