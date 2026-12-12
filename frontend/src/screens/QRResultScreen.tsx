import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { qrService, QrVerificationResult } from '../services/qrService';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';
import { shadows } from '../theme/shadows';
import { LoadingState } from '../components/common/LoadingState';
import { PrimaryButton } from '../components/common/PrimaryButton';

type Props = NativeStackScreenProps<RootStackParamList, 'QRResult'>;

export const QRResultScreen: React.FC<Props> = ({ navigation, route }) => {
  const { qrCode } = route.params;
  const [result, setResult] = useState<QrVerificationResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const runVerification = async () => {
      try {
        const res = await qrService.verifyQrCode(qrCode);
        setResult(res);
      } finally {
        setIsLoading(false);
      }
    };
    runVerification();
  }, [qrCode]);

  if (isLoading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <LoadingState message="Verifying with K2C Farm Network..." />
      </SafeAreaView>
    );
  }

  const isValid = result?.isValid && result.product;
  const product = result?.product;
  const origin = product?.origin;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Verification Certificate</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {isValid ? (
          <View style={styles.verifiedCard}>
            {/* Top Certificate Header */}
            <View style={styles.certBanner}>
              <View style={styles.sealCircle}>
                <Ionicons name="checkmark-done" size={28} color={colors.surface} />
              </View>
              <Text style={styles.certHeading}>Verified Authentic Produce</Text>
              <Text style={styles.certSub}>K2C Direct Farmer Traceability Certificate</Text>
              <View style={styles.codeTag}>
                <Text style={styles.codeTagText}>CODE: {qrCode.toUpperCase()}</Text>
              </View>
            </View>

            {/* Product Snapshot */}
            <View style={styles.productRow}>
              <Image
                source={{ uri: product!.images[0] }}
                style={styles.productThumb}
                resizeMode="cover"
              />
              <View style={styles.productInfo}>
                <Text style={styles.varietyText}>{product!.variety}</Text>
                <Text style={styles.productTitle}>{product!.name}</Text>
                <Text style={styles.packText}>{product!.unit}</Text>
              </View>
            </View>

            {/* Traceability Grid */}
            <View style={styles.traceGrid}>
              <Text style={styles.gridHeading}>Orchard & Origin Details</Text>

              {origin?.farmerName && (
                <View style={styles.gridRow}>
                  <Text style={styles.gridLabel}>Farmer Partner</Text>
                  <Text style={styles.gridValue}>{origin.farmerName}</Text>
                </View>
              )}

              {origin?.farmName && (
                <View style={styles.gridRow}>
                  <Text style={styles.gridLabel}>Orchard / Farm</Text>
                  <Text style={styles.gridValue}>{origin.farmName}</Text>
                </View>
              )}

              {origin?.village && origin.district && (
                <View style={styles.gridRow}>
                  <Text style={styles.gridLabel}>Origin Region</Text>
                  <Text style={styles.gridValue}>
                    {origin.village}, {origin.district}, {origin.state}
                  </Text>
                </View>
              )}

              {origin?.harvestDate && (
                <View style={styles.gridRow}>
                  <Text style={styles.gridLabel}>Harvest Date</Text>
                  <Text style={styles.gridValue}>{origin.harvestDate}</Text>
                </View>
              )}

              {origin?.batchNumber && (
                <View style={styles.gridRow}>
                  <Text style={styles.gridLabel}>Harvest Lot / Batch</Text>
                  <Text style={styles.gridValue}>{origin.batchNumber}</Text>
                </View>
              )}

              {origin?.certification && (
                <View style={[styles.gridRow, { borderBottomWidth: 0 }]}>
                  <Text style={styles.gridLabel}>Certification</Text>
                  <Text style={[styles.gridValue, styles.certValue]}>
                    ✓ {origin.certification}
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.stampBox}>
              <Ionicons name="ribbon-outline" size={20} color={colors.primary} />
              <Text style={styles.stampText}>
                Quality checked by K2C Field Quality Operations. Carbide-free guarantee verified.
              </Text>
            </View>

            <PrimaryButton
              title="View Product in Store"
              onPress={() =>
                navigation.navigate('ProductDetails', {
                  productId: product!.id,
                  initialProduct: product,
                })
              }
              style={styles.actionBtn}
            />
          </View>
        ) : (
          /* Invalid QR Code View */
          <View style={styles.invalidCard}>
            <View style={styles.invalidCircle}>
              <Ionicons name="alert-circle-outline" size={54} color={colors.danger} />
            </View>

            <Text style={styles.invalidTitle}>We couldn't verify this code.</Text>
            <Text style={styles.invalidDesc}>
              Please check the QR code or contact K2C support if you believe this is an authentic package.
            </Text>

            <View style={styles.codeSnippet}>
              <Text style={styles.snippetLabel}>Scanned Code:</Text>
              <Text style={styles.snippetCode}>{qrCode}</Text>
            </View>

            <View style={styles.invalidActions}>
              <PrimaryButton
                title="Scan Another Code"
                onPress={() => navigation.goBack()}
                style={styles.scanAnotherBtn}
              />

              <TouchableOpacity
                style={styles.contactSupportBtn}
                onPress={() => navigation.navigate('Support', {})}
              >
                <Text style={styles.contactSupportText}>Contact K2C Support</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  headerTitle: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  verifiedCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: '#A7F3D0',
    ...shadows.card,
  },
  certBanner: {
    backgroundColor: colors.primaryDark,
    padding: spacing.xl,
    alignItems: 'center',
  },
  sealCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: colors.freshGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
    borderWidth: 2,
    borderColor: colors.mangoGolden,
  },
  certHeading: {
    ...typography.h3,
    color: colors.surface,
  },
  certSub: {
    ...typography.caption,
    color: 'rgba(255, 255, 255, 0.8)',
    marginTop: 2,
  },
  codeTag: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
    marginTop: spacing.md,
  },
  codeTagText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.mangoGolden,
    letterSpacing: 0.5,
  },
  productRow: {
    flexDirection: 'row',
    padding: spacing.lg,
    backgroundColor: colors.mintGreen,
    borderBottomWidth: 1,
    borderBottomColor: '#C8E6C9',
    alignItems: 'center',
  },
  productThumb: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.surface,
  },
  productInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  varietyText: {
    ...typography.caption,
    color: colors.freshGreen,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  productTitle: {
    ...typography.h4,
    color: colors.primaryDark,
  },
  packText: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  traceGrid: {
    padding: spacing.lg,
  },
  gridHeading: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  gridLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  gridValue: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
    maxWidth: 200,
    textAlign: 'right',
  },
  certValue: {
    color: colors.freshGreen,
    fontWeight: '700',
  },
  stampBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
    backgroundColor: colors.primaryMuted,
    padding: spacing.md,
    borderRadius: borderRadius.md,
  },
  stampText: {
    fontSize: 11,
    color: colors.primaryDark,
    flex: 1,
    lineHeight: 16,
  },
  actionBtn: {
    marginHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  invalidCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.xxl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderLight,
    ...shadows.card,
  },
  invalidCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.dangerLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  invalidTitle: {
    ...typography.h2,
    color: colors.danger,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  invalidDesc: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: spacing.xl,
    maxWidth: 290,
  },
  codeSnippet: {
    backgroundColor: colors.background,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    marginBottom: spacing.xl,
    width: '100%',
  },
  snippetLabel: {
    ...typography.caption,
    color: colors.textMuted,
  },
  snippetCode: {
    ...typography.button,
    color: colors.textPrimary,
    marginTop: 2,
  },
  invalidActions: {
    width: '100%',
    gap: spacing.md,
  },
  scanAnotherBtn: {
    width: '100%',
  },
  contactSupportBtn: {
    alignItems: 'center',
    padding: spacing.md,
  },
  contactSupportText: {
    ...typography.buttonSmall,
    color: colors.primary,
  },
});
