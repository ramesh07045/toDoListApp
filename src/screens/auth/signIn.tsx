// SignInScreen.tsx
import React from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Formik } from "formik";
import * as Yup from "yup"; // ✅ validation
import { AppColors } from "../../constants/appcolors";
import { AppFonts } from "../../constants/appFonts";
import { signIn } from "../../services/authService";

const SignInSchema = Yup.object().shape({
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    password: Yup.string()
        .min(8, "Password must be at least 8 characters")
        .required("Password is required"),
});

const SignInScreen = ({ navigation }: any) => {
    const handleLogin = (values: { email: string; password: string }) => {
        signIn(values?.email, values?.password).then(signRes => {
            console.log(signRes)
        }).catch(err => {
            console.log(err)
        })
    };

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: AppColors.primary }}>
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === "ios" ? "padding" : undefined}
            >
                <View
                    style={{
                        backgroundColor: AppColors.background,
                        padding: 20,
                        borderRadius: 10,
                        elevation: 10,
                        top: -30,
                    }}
                >
                    <Text style={styles.title}>Sign In</Text>

                    <Formik
                        initialValues={{ email: "", password: "" }}
                        validationSchema={SignInSchema}
                        onSubmit={(values, { setSubmitting, setErrors }) =>
                            handleLogin(values)
                        }
                    >
                        {({
                            handleChange,
                            handleBlur,
                            handleSubmit,
                            values,
                            errors,
                            touched,
                            isSubmitting,
                        }) => (
                            <>
                                {/* Email */}
                                <TextInput
                                    style={styles.input}
                                    placeholder="Email"
                                    keyboardType="email-address"
                                    value={values.email}
                                    onChangeText={handleChange("email")}
                                    onBlur={handleBlur("email")}
                                    autoCapitalize="none"
                                />
                                {errors.email && touched.email && (
                                    <Text style={styles.error}>{errors.email}</Text>
                                )}

                                {/* Password */}
                                <TextInput
                                    style={styles.input}
                                    placeholder="Password"
                                    secureTextEntry
                                    value={values.password}
                                    onChangeText={handleChange("password")}
                                    onBlur={handleBlur("password")}
                                />
                                {errors.password && touched.password && (
                                    <Text style={styles.error}>{errors.password}</Text>
                                )}

                                {/* Sign In button */}
                                <TouchableOpacity
                                    style={styles.button}
                                    onPress={handleSubmit as any}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? (
                                        <ActivityIndicator color="#fff" />
                                    ) : (
                                        <Text style={styles.buttonText}>Sign In</Text>
                                    )}
                                </TouchableOpacity>

                                {/* Navigate to Sign Up */}
                                <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
                                    <Text style={styles.signupLink}>
                                        Don’t have an account?{" "}
                                        <Text style={{ fontFamily: AppFonts.bold }}>Sign Up</Text>
                                    </Text>
                                </TouchableOpacity>
                            </>
                        )}
                    </Formik>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: "center",
    },
    title: {
        fontSize: 28,
        marginBottom: 30,
        textAlign: "center",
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
    button: {
        backgroundColor: AppColors.primary,
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 10,
    },
    buttonText: {
        color: AppColors.textInverse,
        fontFamily: AppFonts.bold,
        fontSize: 16,
    },
    error: {
        color: AppColors.error,
        marginBottom: 10,
        textAlign: "center",
        fontFamily: AppFonts.normal,
    },
    signupLink: {
        textAlign: "center",
        marginTop: 20,
        fontSize: 15,
        color: AppColors.grey,
        fontFamily: AppFonts.normal,
    },
});

export default SignInScreen;
