import React, { useEffect } from 'react';
import { StyleSheet, Text, View, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing } from '../theme/spacing';
import { storageService } from '../services/storageService';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

export const SplashScreen: React.FC<Props> = ({ navigation }) => {
  useEffect(() => {
    const checkNavigation = async () => {
      const hasSeenOnboarding = await storageService.getItem<boolean>('has_seen_onboarding');
      setTimeout(() => {
        if (!hasSeenOnboarding) {
          navigation.replace('Onboarding');
        } else {
          navigation.replace('MainTabs');
        }
      }, 1200); // quick, elegant transition without unnecessary delay
    };

    checkNavigation();
  }, [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primaryDark} />

      <View style={styles.logoContainer}>
        <View style={styles.iconCircle}>
          <Ionicons name="leaf" size={44} color={colors.mangoGolden} />
        </View>

        <Text style={styles.brandTitle}>K2C</Text>
        <Text style={styles.customerApp}>CUSTOMER APP</Text>

        <View style={styles.divider} />

        <Text style={styles.tagline}>Connecting Farmers to Customers</Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.companyName}>K2C Agro Tech India Pvt. Ltd.</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  logoContainer: {
    alignItems: 'center',
  },
  iconCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.mangoGolden,
    marginBottom: spacing.lg,
  },
  brandTitle: {
    fontSize: 48,
    fontWeight: '900',
    color: colors.surface,
    letterSpacing: 4,
  },
  customerApp: {
    ...typography.caption,
    color: colors.mangoGolden,
    fontWeight: '800',
    letterSpacing: 2,
    marginTop: 4,
  },
  divider: {
    width: 48,
    height: 3,
    backgroundColor: colors.leafGreen,
    borderRadius: 2,
    marginVertical: spacing.lg,
  },
  tagline: {
    ...typography.bodyMedium,
    color: 'rgba(255, 255, 255, 0.9)',
    letterSpacing: 0.5,
    fontStyle: 'italic',
  },
  footer: {
    position: 'absolute',
    bottom: spacing.xxl,
  },
  companyName: {
    ...typography.caption,
    color: 'rgba(255, 255, 255, 0.6)',
    letterSpacing: 0.5,
  },
});
