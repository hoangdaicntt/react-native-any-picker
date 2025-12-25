import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, Pressable } from 'react-native';
import { PickerBottomSheetProps } from '../core/types';
import { SelectPicker } from '../select';
import { DatePicker } from '../date';
import { TimePicker } from '../time';
import { DateTimePicker } from '../datetime';

/**
 * PickerBottomSheet - Bottom sheet modal wrapper for all picker types
 * 
 * @example
 * ```tsx
 * <PickerBottomSheet
 *   visible={showPicker}
 *   onClose={() => setShowPicker(false)}
 *   pickerType="time"
 *   pickerProps={{
 *     value: selectedTime,
 *     onChange: setSelectedTime,
 *     timeFormat: "12"
 *   }}
 *   header={{
 *     title: "Select Time",
 *     showHandle: true
 *   }}
 * />
 * ```
 */
export const PickerBottomSheet: React.FC<PickerBottomSheetProps> = ({
    visible,
    onClose,
    pickerType,
    pickerProps,
    header,
    closeOnBackdrop = true,
    backdropOpacity = 0.5,
    height = 'auto',
    containerStyle,
    contentStyle,
    handleStyle,
}) => {
    // Render the appropriate picker based on type
    const renderPicker = () => {
        switch (pickerType) {
            case 'select':
                return <SelectPicker {...(pickerProps as any)} />;
            case 'date':
                return <DatePicker {...(pickerProps as any)} />;
            case 'time':
                return <TimePicker {...(pickerProps as any)} />;
            case 'datetime':
                return <DateTimePicker {...(pickerProps as any)} />;
            default:
                return null;
        }
    };

    // Default header values
    const headerTitle = header?.title || 'Select';
    const showHandle = header?.showHandle !== false; // Default true
    const leftButtonText = header?.leftButton?.text || 'Cancel';
    const rightButtonText = header?.rightButton?.text || 'Done';

    const handleLeftButton = () => {
        if (header?.leftButton?.onPress) {
            header.leftButton.onPress();
        } else {
            onClose();
        }
    };

    const handleRightButton = () => {
        if (header?.rightButton?.onPress) {
            header.rightButton.onPress();
        } else {
            onClose();
        }
    };

    // Build content style with optional height
    const sheetContentStyle = [
        styles.sheetContent,
        contentStyle,
        typeof height === 'number' ? { height } : null,
    ];

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <View style={[styles.modalOverlay, containerStyle]}>
                <Pressable
                    style={[styles.backdrop, { backgroundColor: `rgba(0, 0, 0, ${backdropOpacity})` }]}
                    onPress={closeOnBackdrop ? onClose : undefined}
                />

                <View style={sheetContentStyle}>
                    {/* Handle Bar */}
                    {showHandle && (
                        <View style={styles.handleContainer}>
                            <View style={[styles.handle, handleStyle]} />
                        </View>
                    )}

                    {/* Header */}
                    <View style={[styles.header, header?.style]}>
                        <TouchableOpacity onPress={handleLeftButton} style={styles.headerButton}>
                            <Text style={[styles.headerButtonText, header?.leftButton?.style]}>
                                {leftButtonText}
                            </Text>
                        </TouchableOpacity>

                        <Text style={styles.headerTitle}>{headerTitle}</Text>

                        <TouchableOpacity onPress={handleRightButton} style={styles.headerButton}>
                            <Text style={[styles.headerButtonText, styles.doneButton, header?.rightButton?.style]}>
                                {rightButtonText}
                            </Text>
                        </TouchableOpacity>
                    </View>

                    {/* Picker */}
                    <View style={styles.pickerContainer}>
                        {renderPicker()}
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    backdrop: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    sheetContent: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        paddingBottom: 20,
    },
    handleContainer: {
        paddingTop: 12,
        paddingBottom: 8,
        alignItems: 'center',
    },
    handle: {
        width: 40,
        height: 4,
        backgroundColor: '#CCCCCC',
        borderRadius: 2,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E0E0E0',
    },
    headerButton: {
        minWidth: 60,
    },
    headerButtonText: {
        fontSize: 16,
        color: '#666666',
    },
    doneButton: {
        color: '#007AFF',
        fontWeight: '600',
        textAlign: 'right',
    },
    headerTitle: {
        fontSize: 17,
        fontWeight: '600',
        color: '#000000',
    },
    pickerContainer: {
        height: 250,
    },
});
