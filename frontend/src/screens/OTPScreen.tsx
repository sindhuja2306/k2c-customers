import React, { useState, useEffect } from 'react';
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

type Props = NativeStackScreenProps<RootStackParamList, 'OTP'>;

const RESEND_TIMER_SECONDS = 30;

export const OTPScreen: React.FC<Props> = ({ navigation, route }) => {
  const { mobileNumber, returnScreen } = route.params;
  const [otp, setOtp] = useState('');
  const [timer, setTimer] = useState(RESEND_TIMER_SECONDS);
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { verifyOtp, sendOtp } = useAuth();

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((t) => t - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const handleVerify = async () => {
    if (otp.length < 4) {
      setErrorMsg('Please enter the 4-digit verification code');
      return;
    }

    setErrorMsg('');
    setIsLoading(true);

    try {
      const success = await verifyOtp(mobileNumber, otp);
      if (success) {
        if (returnScreen) {
          navigation.navigate(returnScreen as any);
        } else {
          navigation.navigate('MainTabs', { screen: 'HomeTab' });
        }
      } else {
        setErrorMsg('Invalid code. Please enter 1234 for testing.');
      }
    } catch {
      setErrorMsg('Verification failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (timer > 0) return;
    setTimer(RESEND_TIMER_SECONDS);
    setErrorMsg('');
    await sendOtp(mobileNumber);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <View style={styles.content}>
          <Text style={styles.title}>Verify Mobile Number</Text>
          <Text style={styles.subtitle}>
            Enter the 4-digit code sent to{' '}
            <Text style={styles.highlightPhone}>+91 {mobileNumber}</Text>
          </Text>

          {/* OTP Input Fields */}
          <View style={styles.otpInputContainer}>
            <TextInput
              style={styles.otpInput}
              value={otp}
              onChangeText={(text) => {
                setOtp(text);
                if (errorMsg) setErrorMsg('');
              }}
              keyboardType="number-pad"
              maxLength={4}
              placeholder="••••"
              placeholderTextColor={colors.textMuted}
              autoFocus
            />
          </View>

          {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

          <View style={styles.testHintBox}>
            <Ionicons name="key-outline" size={16} color={colors.mangoGolden} />
            <Text style={styles.testHintText}>
              Development Test Code: <Text style={styles.boldCode}>1234</Text>
            </Text>
          </View>

          <PrimaryButton
            title="Verify & Continue"
            onPress={handleVerify}
            isLoading={isLoading}
            style={styles.verifyBtn}
          />

          {/* Resend Cooldown */}
          <View style={styles.resendRow}>
            {timer > 0 ? (
              <Text style={styles.timerText}>
                Resend OTP in <Text style={styles.boldTimer}>{timer}s</Text>
              </Text>
            ) : (
              <TouchableOpacity onPress={handleResend}>
                <Text style={styles.resendAction}>Resend OTP</Text>
              </TouchableOpacity>
            )}
          </View>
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
  title: {
    ...typography.h2,
    color: colors.primaryDark,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: spacing.xl,
  },
  highlightPhone: {
    fontWeight: '700',
    color: colors.textPrimary,
  },
  otpInputContainer: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  otpInput: {
    width: 200,
    height: 58,
    borderWidth: 2,
    borderColor: colors.primary,
    borderRadius: borderRadius.md,
    backgroundColor: colors.background,
    textAlign: 'center',
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: 16,
    color: colors.primaryDark,
  },
  errorText: {
    ...typography.caption,
    color: colors.danger,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  testHintBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.mangoLight,
    paddingVertical: 8,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.xl,
  },
  testHintText: {
    fontSize: 12,
    color: colors.textOnMango,
  },
  boldCode: {
    fontWeight: '800',
  },
  verifyBtn: {
    width: '100%',
    marginBottom: spacing.lg,
  },
  resendRow: {
    alignItems: 'center',
  },
  timerText: {
    ...typography.bodySmall,
    color: colors.textMuted,
  },
  boldTimer: {
    fontWeight: '700',
    color: colors.textPrimary,
  },
  resendAction: {
    ...typography.button,
    color: colors.primary,
    textDecorationLine: 'underline',
  },
});
