import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, Pressable } from 'react-native';
import { PickerModalProps } from '../core/types';
import { SelectPicker } from '../select';
import { DatePicker } from '../date';
import { TimePicker } from '../time';
import { DateTimePicker } from '../datetime';

/**
 * PickerModal - Full-screen modal wrapper for all picker types
 * 
 * @example
 * ```tsx
 * <PickerModal
 *   visible={showPicker}
 *   onClose={() => setShowPicker(false)}
 *   pickerType="date"
 *   pickerProps={{
 *     value: selectedDate,
 *     onChange: setSelectedDate,
 *     format: "DD/MMM/YYYY"
 *   }}
 *   header={{
 *     title: "Select Date",
 *     leftButton: { text: "Cancel" },
 *     rightButton: { text: "Done" }
 *   }}
 * />
 * ```
 */
export const PickerModal: React.FC<PickerModalProps> = ({
    visible,
    onClose,
    pickerType,
    pickerProps,
    header,
    footer,
    closeOnBackdrop = true,
    animationType = 'slide',
    backdropOpacity = 0.5,
    containerStyle,
    contentStyle,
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

    return (
        <Modal
            visible={visible}
            transparent
            animationType={animationType}
            onRequestClose={onClose}
        >
            <View style={[styles.modalOverlay, { backgroundColor: `rgba(0, 0, 0, ${backdropOpacity})` }, containerStyle]}>
                <Pressable
                    style={styles.backdrop}
                    onPress={closeOnBackdrop ? onClose : undefined}
                />
                <View style={[styles.modalContent, contentStyle]}>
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

                    {/* Footer (optional) */}
                    {footer && (
                        <View style={[styles.footer, footer.style]}>
                            {footer.leftButton && (
                                <TouchableOpacity
                                    onPress={footer.leftButton.onPress}
                                    style={styles.footerButton}
                                >
                                    <Text style={[styles.footerButtonText, footer.leftButton.style]}>
                                        {footer.leftButton.text}
                                    </Text>
                                </TouchableOpacity>
                            )}

                            {footer.rightButton && (
                                <TouchableOpacity
                                    onPress={footer.rightButton.onPress}
                                    style={styles.footerButton}
                                >
                                    <Text style={[styles.footerButtonText, footer.rightButton.style]}>
                                        {footer.rightButton.text}
                                    </Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    )}
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backdrop: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    modalContent: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        width: '90%',
        maxWidth: 400,
        overflow: 'hidden',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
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
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#E0E0E0',
    },
    footerButton: {
        flex: 1,
        marginHorizontal: 8,
    },
    footerButtonText: {
        fontSize: 16,
        color: '#007AFF',
        textAlign: 'center',
    },
});
