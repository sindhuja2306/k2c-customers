import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useAddress } from '../store/AddressContext';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';
import { AddressCard } from '../components/address/AddressCard';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { EmptyState } from '../components/common/EmptyState';

type Props = NativeStackScreenProps<RootStackParamList, 'AddressList'>;

export const AddressListScreen: React.FC<Props> = ({ navigation, route }) => {
  const { selectMode } = route.params || {};
  const { addresses, selectedAddress, selectAddress, deleteAddress } = useAddress();

  const handleSelect = (id: string) => {
    selectAddress(id);
    if (selectMode) {
      navigation.goBack();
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
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {selectMode ? 'Select Delivery Address' : 'Saved Addresses'}
        </Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Add New Address Button */}
        <TouchableOpacity
          style={styles.addNewButton}
          onPress={() => navigation.navigate('AddressForm', {})}
          activeOpacity={0.85}
        >
          <View style={styles.plusCircle}>
            <Ionicons name="add" size={20} color={colors.surface} />
          </View>
          <Text style={styles.addNewText}>Add New Delivery Address</Text>
        </TouchableOpacity>

        {addresses.length === 0 ? (
          <EmptyState
            icon="location-outline"
            title="No delivery address yet"
            description="Add your home or office address to receive farm-fresh deliveries."
            actionText="Add New Address"
            onAction={() => navigation.navigate('AddressForm', {})}
          />
        ) : (
          <View style={styles.addressList}>
            {addresses.map((addr) => (
              <AddressCard
                key={addr.id}
                address={addr}
                isSelected={selectedAddress?.id === addr.id}
                onSelect={() => handleSelect(addr.id)}
                onEdit={() => navigation.navigate('AddressForm', { address: addr })}
                onDelete={() => deleteAddress(addr.id)}
                selectable={selectMode}
              />
            ))}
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
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  addNewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    marginBottom: spacing.lg,
    gap: spacing.md,
  },
  plusCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addNewText: {
    ...typography.button,
    color: colors.primary,
    fontWeight: '700',
  },
  addressList: {
    gap: spacing.sm,
  },
});
