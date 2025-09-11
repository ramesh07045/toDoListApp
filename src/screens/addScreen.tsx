// AddTaskScreen.js
import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    Platform,
} from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    Easing,
} from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { AppColors } from "../constants/appcolors";
import { AppFonts } from "../constants/appFonts";
import { Formik } from 'formik';
import * as Yup from 'yup';

const TaskSchema = Yup.object().shape({
    title: Yup.string().min(3, 'Title must be at least 3 characters').required('Title is required'),
    description: Yup.string().min(5, 'Description must be at least 5 characters').required('Description is required'),
    date: Yup.date().required('Due date is required').typeError('Due date is required'),
});

export default function AddTaskScreen() {
    const navigation = useNavigation();

    // Form State
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState<Date | null>(null);
    const [showDatePicker, setShowDatePicker] = useState(false);


    const onDateChange = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShowDatePicker(Platform.OS === 'ios');
        setDate(currentDate);
    };

    return (
        <Animated.View style={[styles.container]}>
            <Text style={styles.title}>Add Task</Text>
            <Formik
                initialValues={{ title: '', description: '', date: null }}
                validationSchema={TaskSchema}
                onSubmit={(values, { setSubmitting }) => {
                    navigation.goBack()
                    setSubmitting(false);
                }}
                enableReinitialize
            >
                {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isSubmitting, setFieldValue }) => (
                    <>
                        <TextInput
                            style={styles.input}
                            placeholder="Task Title"
                            value={values.title}
                            onChangeText={handleChange('title')}
                            onBlur={handleBlur('title')}
                        />
                        {errors.title && touched.title && (
                            <Text style={styles.error}>{errors.title}</Text>
                        )}
                        <TextInput
                            style={[styles.input, styles.textArea]}
                            placeholder="Task Description"
                            value={values.description}
                            onChangeText={handleChange('description')}
                            onBlur={handleBlur('description')}
                            multiline
                            numberOfLines={4}
                        />
                        {errors.description && touched.description && (
                            <Text style={styles.error}>{errors.description}</Text>
                        )}
                        <TouchableOpacity
                            onPress={() => setShowDatePicker(true)}
                            style={styles.datePickerBtn}
                        >
                            <Text style={styles.dateText}>
                                {values.date ? new Date(values.date).toDateString() : 'Select Due Date'}
                            </Text>
                        </TouchableOpacity>
                        {errors.date && touched.date && (
                            <Text style={styles.error}>{errors.date}</Text>
                        )}
                        {showDatePicker && (
                            <DateTimePicker
                                value={values.date ? new Date(values.date) : new Date()}
                                mode="date"
                                display="default"
                                onChange={(event, selectedDate) => {
                                    setShowDatePicker(Platform.OS === 'ios');
                                    setFieldValue('date', selectedDate || values.date);
                                }}
                            />
                        )}
                        <TouchableOpacity style={styles.saveBtn} onPress={handleSubmit as any} disabled={isSubmitting}>
                            <Text style={styles.saveText}>Save Task</Text>
                        </TouchableOpacity>
                    </>
                )}
            </Formik>
            <TouchableOpacity
                style={styles.backBtn}
                onPress={() => {
                    navigation.goBack()
                }}
            >
                <Text style={styles.backText}>← Cancel</Text>
            </TouchableOpacity>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: AppColors.background,
        padding: 20,
        justifyContent: 'center',
    },
    title: {
        fontSize: 28,
        marginBottom: 20,
        textAlign: 'center',
        color: AppColors.darkBackground,
        fontFamily: AppFonts.bold,
    },
    input: {
        borderWidth: 1,
        borderColor: AppColors.border,
        borderRadius: 10,
        padding: 12,
        marginBottom: 10,
        fontSize: 16,
        backgroundColor: AppColors.background,
        fontFamily: AppFonts.normal,
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    datePickerBtn: {
        padding: 12,
        backgroundColor: AppColors.backgroundLight,
        borderRadius: 10,
        marginBottom: 15,
    },
    dateText: {
        fontSize: 16,
        color: AppColors.textPrimary,
        fontFamily: AppFonts.normal,
    },
    saveBtn: {
        backgroundColor: AppColors.primary,
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 10,
    },
    saveText: {
        color: AppColors.textInverse,
        fontFamily: AppFonts.bold,
        fontSize: 16,
    },
    backBtn: {
        marginTop: 20,
        alignItems: 'center',
    },
    backText: {
        color: AppColors.primary,
        fontFamily: AppFonts.bold,
        fontSize: 14,
    },
    error: {
        color: AppColors.error,
        marginBottom: 10,
        textAlign: 'center',
        fontFamily: AppFonts.normal,
    },
});
