import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useAuth } from '../store/AuthContext';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';
import { PrimaryButton } from '../components/common/PrimaryButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({ navigation, route }) => {
  const [mobileNumber, setMobileNumber] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { sendOtp } = useAuth();
  const returnScreen = route.params?.returnScreen;

  const handleSendOtp = async () => {
    const cleanNumber = mobileNumber.replace(/\D/g, '');
    if (cleanNumber.length !== 10) {
      setErrorMsg('Please enter a valid 10-digit Indian mobile number');
      return;
    }

    setErrorMsg('');
    setIsLoading(true);

    try {
      const res = await sendOtp(cleanNumber);
      if (res.success) {
        navigation.navigate('OTP', {
          mobileNumber: cleanNumber,
          returnScreen,
        });
      } else {
        setErrorMsg(res.message || 'Unable to send OTP. Please try again.');
      }
    } catch {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="close" size={26} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <View style={styles.content}>
          {/* Brand Icon */}
          <View style={styles.brandBadge}>
            <Ionicons name="leaf" size={28} color={colors.mangoGolden} />
          </View>

          <Text style={styles.title}>Welcome to K2C</Text>
          <Text style={styles.subtitle}>
            Enter your mobile number to sign in or create your customer account.
          </Text>

          {/* Phone Input with +91 country code */}
          <View style={styles.inputContainer}>
            <View style={styles.countryCodeBox}>
              <Text style={styles.flagEmoji}>🇮🇳</Text>
              <Text style={styles.countryCodeText}>+91</Text>
            </View>

            <TextInput
              style={styles.phoneInput}
              placeholder="10-digit mobile number"
              placeholderTextColor={colors.textMuted}
              keyboardType="phone-pad"
              maxLength={10}
              value={mobileNumber}
              onChangeText={(text) => {
                setMobileNumber(text);
                if (errorMsg) setErrorMsg('');
              }}
              autoFocus
            />
          </View>

          {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

          {/* Quick Demo Hint */}
          <View style={styles.demoNotice}>
            <Ionicons name="information-circle-outline" size={16} color={colors.primary} />
            <Text style={styles.demoText}>
              In development mode, you can use any valid 10-digit number. Test OTP is <Text style={styles.bold}>1234</Text>.
            </Text>
          </View>

          <PrimaryButton
            title="Get Verification Code"
            onPress={handleSendOtp}
            isLoading={isLoading}
            style={styles.submitBtn}
          />

          <Text style={styles.termsNote}>
            By continuing, you agree to K2C's{' '}
            <Text style={styles.linkText}>Terms of Service</Text> and{' '}
            <Text style={styles.linkText}>Privacy Policy</Text>.
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
  },
  brandBadge: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.h1,
    color: colors.primaryDark,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: spacing.xl,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    backgroundColor: colors.background,
    height: 54,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.xs,
  },
  countryCodeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingRight: spacing.md,
    borderRightWidth: 1,
    borderRightColor: colors.border,
    marginRight: spacing.md,
  },
  flagEmoji: {
    fontSize: 18,
  },
  countryCodeText: {
    ...typography.button,
    color: colors.textPrimary,
  },
  phoneInput: {
    flex: 1,
    ...typography.button,
    color: colors.textPrimary,
    letterSpacing: 1,
  },
  errorText: {
    ...typography.caption,
    color: colors.danger,
    marginTop: 4,
    marginBottom: spacing.sm,
  },
  demoNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.mintGreen,
    padding: spacing.md,
    borderRadius: borderRadius.sm,
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
  demoText: {
    fontSize: 12,
    color: colors.primaryDark,
    flex: 1,
    lineHeight: 16,
  },
  bold: {
    fontWeight: '800',
  },
  submitBtn: {
    width: '100%',
    marginBottom: spacing.lg,
  },
  termsNote: {
    ...typography.caption,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 18,
  },
  linkText: {
    color: colors.primary,
    fontWeight: '600',
  },
});
