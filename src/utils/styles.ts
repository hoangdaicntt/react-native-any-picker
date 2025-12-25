import { StyleSheet } from 'react-native';
import { ITEM_HEIGHT, PICKER_HEIGHT } from './constants';

export const sharedStyles = StyleSheet.create({
    pickerContainer: {
        height: PICKER_HEIGHT,
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    wheelContainer: {
        height: PICKER_HEIGHT,
        width: '100%'
    },
    wheelContainerFixed: {
        width: 80,
        height: PICKER_HEIGHT,
    },
    separator: {
        width: 12,
    },
    selectionIndicator: {
        position: 'absolute',
        top: ITEM_HEIGHT * 2,
        left: 0,
        right: 0,
        height: ITEM_HEIGHT,
        pointerEvents: 'none',
        borderRadius: 9,
    },
    wheelItem: {
        height: ITEM_HEIGHT,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 8,
        flexDirection: 'row',
    },
});
