// Example usage of react-native-any-picker
// This file demonstrates how to use all three picker variants

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { SelectPicker, DatePicker, TimePicker } from 'react-native-any-picker';
// Or import specific pickers:
// import { SelectPicker } from 'react-native-any-picker/select';
// import { DatePicker } from 'react-native-any-picker/date';
// import { TimePicker } from 'react-native-any-picker/time';

export const PickerExamples = () => {
    // SelectPicker state
    const [selectedFruit, setSelectedFruit] = useState('apple');
    const [showSelectPicker, setShowSelectPicker] = useState(false);

    // DatePicker state
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);

    // TimePicker state
    const [selectedTime, setSelectedTime] = useState(new Date());
    const [showTimePicker, setShowTimePicker] = useState(false);

    // SelectPicker data
    const fruitItems = [
        { label: 'Apple', value: 'apple' },
        { label: 'Banana', value: 'banana' },
        { label: 'Orange', value: 'orange' },
        { label: 'Grape', value: 'grape' },
        { label: 'Mango', value: 'mango' },
    ];

    // Custom theme
    const customTheme = {
        colors: {
            text: '#333333',
            border: '#E0E0E0',
            indicator: '#007AFF20',
            background: '#FFFFFF',
        },
        fonts: {
            size: {
                xl: 18,
                lg: 15,
                base: 13,
                sm: 11,
            },
            family: 'System',
        },
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>React Native Any Picker Examples</Text>

            {/* SelectPicker Example */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>SelectPicker</Text>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => setShowSelectPicker(true)}
                >
                    <Text style={styles.buttonText}>
                        Select Fruit: {selectedFruit}
                    </Text>
                </TouchableOpacity>

                <Modal
                    visible={showSelectPicker}
                    transparent
                    animationType="slide"
                    onRequestClose={() => setShowSelectPicker(false)}
                >
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalContent}>
                            <View style={styles.modalHeader}>
                                <TouchableOpacity onPress={() => setShowSelectPicker(false)}>
                                    <Text style={styles.headerButton}>Cancel</Text>
                                </TouchableOpacity>
                                <Text style={styles.headerTitle}>Select Fruit</Text>
                                <TouchableOpacity onPress={() => setShowSelectPicker(false)}>
                                    <Text style={[styles.headerButton, styles.doneButton]}>Done</Text>
                                </TouchableOpacity>
                            </View>
                            <SelectPicker
                                items={fruitItems}
                                value={selectedFruit}
                                onValueChange={setSelectedFruit}
                                theme={customTheme}
                            />
                        </View>
                    </View>
                </Modal>
            </View>

            {/* DatePicker Example */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>DatePicker</Text>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => setShowDatePicker(true)}
                >
                    <Text style={styles.buttonText}>
                        Date: {selectedDate.toLocaleDateString()}
                    </Text>
                </TouchableOpacity>

                <Modal
                    visible={showDatePicker}
                    transparent
                    animationType="slide"
                    onRequestClose={() => setShowDatePicker(false)}
                >
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalContent}>
                            <View style={styles.modalHeader}>
                                <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                                    <Text style={styles.headerButton}>Cancel</Text>
                                </TouchableOpacity>
                                <Text style={styles.headerTitle}>Select Date</Text>
                                <TouchableOpacity onPress={() => setShowDatePicker(false)}>
                                    <Text style={[styles.headerButton, styles.doneButton]}>Done</Text>
                                </TouchableOpacity>
                            </View>
                            <DatePicker
                                value={selectedDate}
                                onValueChange={setSelectedDate}
                                minimumDate={new Date(2000, 0, 1)}
                                maximumDate={new Date(2030, 11, 31)}
                                theme={customTheme}
                            />
                        </View>
                    </View>
                </Modal>
            </View>

            {/* TimePicker Example */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>TimePicker (12-hour)</Text>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => setShowTimePicker(true)}
                >
                    <Text style={styles.buttonText}>
                        Time: {selectedTime.toLocaleTimeString()}
                    </Text>
                </TouchableOpacity>

                <Modal
                    visible={showTimePicker}
                    transparent
                    animationType="slide"
                    onRequestClose={() => setShowTimePicker(false)}
                >
                    <View style={styles.modalOverlay}>
                        <View style={styles.modalContent}>
                            <View style={styles.modalHeader}>
                                <TouchableOpacity onPress={() => setShowTimePicker(false)}>
                                    <Text style={styles.headerButton}>Cancel</Text>
                                </TouchableOpacity>
                                <Text style={styles.headerTitle}>Select Time</Text>
                                <TouchableOpacity onPress={() => setShowTimePicker(false)}>
                                    <Text style={[styles.headerButton, styles.doneButton]}>Done</Text>
                                </TouchableOpacity>
                            </View>
                            <TimePicker
                                value={selectedTime}
                                onValueChange={setSelectedTime}
                                format="12"
                                minuteInterval={5}
                                theme={customTheme}
                                texts={{ am: 'AM', pm: 'PM' }}
                            />
                        </View>
                    </View>
                </Modal>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#F5F5F5',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center',
    },
    section: {
        marginBottom: 30,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 10,
    },
    button: {
        backgroundColor: '#007AFF',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '500',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        width: '100%',
        maxWidth: 400,
        overflow: 'hidden',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    headerButton: {
        fontSize: 16,
        color: '#666666',
    },
    doneButton: {
        color: '#007AFF',
        fontWeight: '600',
    },
    headerTitle: {
        fontSize: 17,
        fontWeight: '600',
    },
});
