import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface OptionItemProps {
    letter: string;
    text: string;
    isSelected: boolean;
    isCorrect: boolean;
    isAnswered: boolean;
    onPress: () => void;
}

export const OptionItem: React.FC<OptionItemProps> = ({
                                                          letter,
                                                          text,
                                                          isSelected,
                                                          isCorrect,
                                                          isAnswered,
                                                          onPress,
                                                      }) => {
    const showAsCorrect = isAnswered && isCorrect;
    const showAsWrong = isAnswered && isSelected && !isCorrect;

    return (
        <TouchableOpacity
            activeOpacity={0.8}
            disabled={isAnswered}
            onPress={onPress}
            style={[
                styles.optionButton,
                !isAnswered && styles.defaultOption,
                showAsCorrect && styles.correctOption,
                showAsWrong && styles.wrongOption,
                isAnswered && !showAsCorrect && !showAsWrong && styles.dimmedOption,
            ]}
        >
            <View style={styles.leftContent}>
                <Text
                    style={[
                        styles.letterText,
                        showAsCorrect && styles.correctLetter,
                        showAsWrong && styles.wrongLetter,
                    ]}
                >
                    {letter})
                </Text>
                <Text style={styles.optionText}>{text}</Text>
            </View>

            {showAsCorrect && (
                <View style={styles.correctIconCircle}>
                    <Ionicons name="checkmark" size={16} color="#0B281E" />
                </View>
            )}

            {showAsWrong && (
                <View style={styles.wrongIconCircle}>
                    <Ionicons name="close" size={16} color="#FFFDF9" />
                </View>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    optionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 15,
        paddingHorizontal: 18,
        borderRadius: 28,
        marginBottom: 13,
        borderWidth: 2,
    },
    defaultOption: {
        backgroundColor: '#133B2E',
        borderColor: '#2B6B56',
    },
    dimmedOption: {
        backgroundColor: '#103126',
        borderColor: '#1E4D3E',
        opacity: 0.78,
    },
    correctOption: {
        backgroundColor: 'rgba(56, 176, 0, 0.24)',
        borderColor: '#70E000',
        shadowColor: '#70E000',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.45,
        shadowRadius: 8,
        elevation: 5,
    },
    wrongOption: {
        backgroundColor: 'rgba(214, 40, 40, 0.28)',
        borderColor: '#E63946',
    },
    leftContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        paddingRight: 8,
    },
    letterText: {
        color: '#FFD166',
        fontSize: 16,
        fontWeight: '800',
        marginRight: 12,
    },
    correctLetter: {
        color: '#70E000',
    },
    wrongLetter: {
        color: '#FF758F',
    },
    optionText: {
        color: '#FFFDF9',
        fontSize: 16,
        fontWeight: '600',
        flexShrink: 1,
    },
    correctIconCircle: {
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: '#70E000',
        justifyContent: 'center',
        alignItems: 'center',
    },
    wrongIconCircle: {
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: '#D62828',
        justifyContent: 'center',
        alignItems: 'center',
    },
});