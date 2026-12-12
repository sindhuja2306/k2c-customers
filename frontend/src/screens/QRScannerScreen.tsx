import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  ScrollView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';
import { PrimaryButton } from '../components/common/PrimaryButton';

type Props = NativeStackScreenProps<RootStackParamList, 'QRScanner'>;

export const QRScannerScreen: React.FC<Props> = ({ navigation }) => {
  const [manualCode, setManualCode] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleVerifyCode = (codeToVerify: string) => {
    const clean = codeToVerify.trim();
    if (!clean) {
      setErrorMsg('Please enter a verification code');
      return;
    }
    setErrorMsg('');
    navigation.navigate('QRResult', { qrCode: clean });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primaryDark} />

      {/* Top Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="close" size={26} color={colors.surface} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Produce Traceability</Text>
        <View style={{ width: 26 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* Scanner Viewfinder Area */}
        <View style={styles.scannerWrapper}>
          <View style={styles.viewfinder}>
            <View style={[styles.corner, styles.cornerTL]} />
            <View style={[styles.corner, styles.cornerTR]} />
            <View style={[styles.corner, styles.cornerBL]} />
            <View style={[styles.corner, styles.cornerBR]} />

            <View style={styles.scannerCenter}>
              <Ionicons name="qr-code-outline" size={64} color="rgba(255,255,255,0.7)" />
              <Text style={styles.scanHint}>Align QR code on packaging box inside frame</Text>
            </View>
          </View>
        </View>

        {/* Info Text */}
        <View style={styles.infoBox}>
          <Ionicons name="shield-checkmark" size={20} color={colors.mangoGolden} />
          <Text style={styles.infoText}>
            Every genuine K2C harvest box includes a traceable QR code to verify orchard location and harvest date.
          </Text>
        </View>

        {/* Manual Code Entry (Development / Fallback Mode) */}
        <View style={styles.manualEntryCard}>
          <Text style={styles.manualTitle}>Manual Code Verification</Text>
          <Text style={styles.manualSubtitle}>
            If scanning is unavailable, enter the code stamped below the QR label:
          </Text>

          <View style={styles.inputRow}>
            <TextInput
              style={styles.input}
              placeholder="e.g. K2C-BGP-2026-01"
              placeholderTextColor={colors.textMuted}
              value={manualCode}
              onChangeText={(text) => {
                setManualCode(text);
                if (errorMsg) setErrorMsg('');
              }}
              autoCapitalize="characters"
              autoCorrect={false}
            />
            <TouchableOpacity
              style={styles.verifyBtn}
              onPress={() => handleVerifyCode(manualCode)}
              activeOpacity={0.85}
            >
              <Text style={styles.verifyBtnText}>Verify</Text>
            </TouchableOpacity>
          </View>

          {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

          {/* Quick-tap Sample Codes for demo */}
          <Text style={styles.sampleHeader}>Quick Demo Codes:</Text>
          <View style={styles.quickCodeRow}>
            {[
              { label: 'Banginapalli Mango', code: 'K2C-BGP-2026-01' },
              { label: 'Himayat Mango', code: 'K2C-HIM-2026-02' },
              { label: 'Groundnut Oil', code: 'K2C-OIL-2026-11' },
            ].map((sample) => (
              <TouchableOpacity
                key={sample.code}
                style={styles.samplePill}
                onPress={() => handleVerifyCode(sample.code)}
              >
                <Text style={styles.sampleLabel}>{sample.label}</Text>
                <Text style={styles.sampleCode}>{sample.code}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.primaryDark,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
  headerTitle: {
    ...typography.h3,
    color: colors.surface,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxxl,
    alignItems: 'center',
  },
  scannerWrapper: {
    width: '100%',
    alignItems: 'center',
    marginVertical: spacing.lg,
  },
  viewfinder: {
    width: 260,
    height: 260,
    borderRadius: borderRadius.lg,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  corner: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderColor: colors.mangoGolden,
  },
  cornerTL: {
    top: -2,
    left: -2,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderTopLeftRadius: 8,
  },
  cornerTR: {
    top: -2,
    right: -2,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderTopRightRadius: 8,
  },
  cornerBL: {
    bottom: -2,
    left: -2,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderBottomLeftRadius: 8,
  },
  cornerBR: {
    bottom: -2,
    right: -2,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderBottomRightRadius: 8,
  },
  scannerCenter: {
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
  },
  scanHint: {
    ...typography.caption,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginTop: spacing.md,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    marginBottom: spacing.xl,
    width: '100%',
  },
  infoText: {
    ...typography.bodySmall,
    color: colors.surface,
    flex: 1,
    lineHeight: 18,
  },
  manualEntryCard: {
    width: '100%',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
  },
  manualTitle: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  manualSubtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
    marginBottom: spacing.md,
  },
  inputRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    height: 48,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    ...typography.button,
    color: colors.textPrimary,
    backgroundColor: colors.background,
  },
  verifyBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  verifyBtnText: {
    ...typography.buttonSmall,
    color: colors.surface,
    fontWeight: '700',
  },
  errorText: {
    ...typography.caption,
    color: colors.danger,
    marginTop: 4,
  },
  sampleHeader: {
    ...typography.caption,
    color: colors.textMuted,
    fontWeight: '700',
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
  },
  quickCodeRow: {
    gap: spacing.xs,
  },
  samplePill: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  sampleLabel: {
    ...typography.bodySmall,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  sampleCode: {
    fontSize: 11,
    color: colors.primary,
    fontWeight: '700',
  },
});
