import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { AddressFormData, AddressType } from '../types/address';
import { useAddress } from '../store/AddressContext';
import { addressService } from '../services/addressService';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';
import { PrimaryButton } from '../components/common/PrimaryButton';

type Props = NativeStackScreenProps<RootStackParamList, 'AddressForm'>;

export const AddressFormScreen: React.FC<Props> = ({ navigation, route }) => {
  const existing = route.params?.address;
  const isEditing = !!existing;

  const { addAddress, updateAddress } = useAddress();

  const [recipientName, setRecipientName] = useState(existing?.recipientName || '');
  const [mobileNumber, setMobileNumber] = useState(existing?.mobileNumber || '');
  const [houseBuilding, setHouseBuilding] = useState(existing?.houseBuilding || '');
  const [streetLocality, setStreetLocality] = useState(existing?.streetLocality || '');
  const [villageTownCity, setVillageTownCity] = useState(existing?.villageTownCity || 'Hyderabad');
  const [mandal, setMandal] = useState(existing?.mandal || '');
  const [district, setDistrict] = useState(existing?.district || 'Hyderabad');
  const [state, setState] = useState(existing?.state || 'Telangana');
  const [pincode, setPincode] = useState(existing?.pincode || '');
  const [landmark, setLandmark] = useState(existing?.landmark || '');
  const [type, setType] = useState<AddressType>(existing?.type || 'HOME');
  const [isDefault, setIsDefault] = useState(existing?.isDefault || false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!recipientName.trim()) newErrors.recipientName = 'Name is required';
    if (!mobileNumber.trim() || mobileNumber.replace(/\D/g, '').length !== 10) {
      newErrors.mobileNumber = 'Valid 10-digit phone number is required';
    }
    if (!houseBuilding.trim()) newErrors.houseBuilding = 'Flat / House number is required';
    if (!streetLocality.trim()) newErrors.streetLocality = 'Street / Colony is required';
    if (!villageTownCity.trim()) newErrors.villageTownCity = 'City / Town is required';
    if (!district.trim()) newErrors.district = 'District is required';
    if (!state.trim()) newErrors.state = 'State is required';

    const pincodeCheck = addressService.validateIndianPincode(pincode);
    if (!pincodeCheck.isValid) {
      newErrors.pincode = pincodeCheck.message || 'Invalid PIN code';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setIsLoading(true);
    const data: AddressFormData = {
      recipientName: recipientName.trim(),
      mobileNumber: mobileNumber.replace(/\D/g, ''),
      houseBuilding: houseBuilding.trim(),
      streetLocality: streetLocality.trim(),
      villageTownCity: villageTownCity.trim(),
      mandal: mandal.trim() || undefined,
      district: district.trim(),
      state: state.trim(),
      pincode: pincode.trim(),
      landmark: landmark.trim() || undefined,
      type,
      isDefault,
    };

    try {
      if (isEditing && existing) {
        await updateAddress(existing.id, data);
      } else {
        await addAddress(data);
      }
      navigation.goBack();
    } catch {
      Alert.alert('Error', 'Unable to save address. Please try again.');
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
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {isEditing ? 'Edit Delivery Address' : 'Add New Address'}
        </Text>
        <View style={{ width: 24 }} />
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          {/* Address Type Selector */}
          <Text style={styles.sectionTitle}>Address Type</Text>
          <View style={styles.typeSelectorRow}>
            {(['HOME', 'WORK', 'OTHER'] as AddressType[]).map((t) => (
              <TouchableOpacity
                key={t}
                style={[styles.typeButton, type === t && styles.typeButtonSelected]}
                onPress={() => setType(t)}
              >
                <Ionicons
                  name={
                    t === 'HOME'
                      ? 'home-outline'
                      : t === 'WORK'
                      ? 'briefcase-outline'
                      : 'location-outline'
                  }
                  size={16}
                  color={type === t ? colors.surface : colors.textPrimary}
                />
                <Text style={[styles.typeText, type === t && styles.typeTextSelected]}>
                  {t}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Contact Details */}
          <Text style={styles.sectionTitle}>Contact Person</Text>
          <View style={styles.field}>
            <Text style={styles.label}>Recipient Full Name *</Text>
            <TextInput
              style={[styles.input, errors.recipientName && styles.inputError]}
              placeholder="e.g. Vamshi Krishna"
              placeholderTextColor={colors.textMuted}
              value={recipientName}
              onChangeText={setRecipientName}
            />
            {errors.recipientName && <Text style={styles.errorText}>{errors.recipientName}</Text>}
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>10-Digit Mobile Number *</Text>
            <TextInput
              style={[styles.input, errors.mobileNumber && styles.inputError]}
              placeholder="e.g. 9876543210"
              placeholderTextColor={colors.textMuted}
              keyboardType="phone-pad"
              maxLength={10}
              value={mobileNumber}
              onChangeText={setMobileNumber}
            />
            {errors.mobileNumber && <Text style={styles.errorText}>{errors.mobileNumber}</Text>}
          </View>

          {/* Address Details */}
          <Text style={styles.sectionTitle}>Address Details</Text>
          <View style={styles.field}>
            <Text style={styles.label}>Flat / House No. / Building Name *</Text>
            <TextInput
              style={[styles.input, errors.houseBuilding && styles.inputError]}
              placeholder="e.g. Flat 402, Green Meadows Apts"
              placeholderTextColor={colors.textMuted}
              value={houseBuilding}
              onChangeText={setHouseBuilding}
            />
            {errors.houseBuilding && <Text style={styles.errorText}>{errors.houseBuilding}</Text>}
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Street / Road / Locality *</Text>
            <TextInput
              style={[styles.input, errors.streetLocality && styles.inputError]}
              placeholder="e.g. Road No. 12, Banjara Hills"
              placeholderTextColor={colors.textMuted}
              value={streetLocality}
              onChangeText={setStreetLocality}
            />
            {errors.streetLocality && <Text style={styles.errorText}>{errors.streetLocality}</Text>}
          </View>

          <View style={styles.rowFields}>
            <View style={[styles.field, { flex: 1 }]}>
              <Text style={styles.label}>6-Digit PIN Code *</Text>
              <TextInput
                style={[styles.input, errors.pincode && styles.inputError]}
                placeholder="500034"
                placeholderTextColor={colors.textMuted}
                keyboardType="number-pad"
                maxLength={6}
                value={pincode}
                onChangeText={setPincode}
              />
              {errors.pincode && <Text style={styles.errorText}>{errors.pincode}</Text>}
            </View>

            <View style={[styles.field, { flex: 1 }]}>
              <Text style={styles.label}>City / Town *</Text>
              <TextInput
                style={[styles.input, errors.villageTownCity && styles.inputError]}
                placeholder="Hyderabad"
                placeholderTextColor={colors.textMuted}
                value={villageTownCity}
                onChangeText={setVillageTownCity}
              />
              {errors.villageTownCity && (
                <Text style={styles.errorText}>{errors.villageTownCity}</Text>
              )}
            </View>
          </View>

          <View style={styles.rowFields}>
            <View style={[styles.field, { flex: 1 }]}>
              <Text style={styles.label}>District *</Text>
              <TextInput
                style={[styles.input, errors.district && styles.inputError]}
                placeholder="Hyderabad"
                placeholderTextColor={colors.textMuted}
                value={district}
                onChangeText={setDistrict}
              />
              {errors.district && <Text style={styles.errorText}>{errors.district}</Text>}
            </View>

            <View style={[styles.field, { flex: 1 }]}>
              <Text style={styles.label}>State *</Text>
              <TextInput
                style={[styles.input, errors.state && styles.inputError]}
                placeholder="Telangana"
                placeholderTextColor={colors.textMuted}
                value={state}
                onChangeText={setState}
              />
              {errors.state && <Text style={styles.errorText}>{errors.state}</Text>}
            </View>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Landmark (Optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Near City Center Mall"
              placeholderTextColor={colors.textMuted}
              value={landmark}
              onChangeText={setLandmark}
            />
          </View>

          {/* Set as Default checkbox */}
          <TouchableOpacity
            style={styles.defaultCheckboxRow}
            onPress={() => setIsDefault((prev) => !prev)}
            activeOpacity={0.8}
          >
            <View style={[styles.checkbox, isDefault && styles.checkboxChecked]}>
              {isDefault && <Ionicons name="checkmark" size={14} color={colors.surface} />}
            </View>
            <Text style={styles.defaultLabel}>Set as default delivery address</Text>
          </TouchableOpacity>

          <PrimaryButton
            title={isEditing ? 'Update Address' : 'Save & Deliver Here'}
            onPress={handleSubmit}
            isLoading={isLoading}
            style={styles.submitBtn}
          />
        </ScrollView>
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
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  typeSelectorRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  typeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    height: 42,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
  },
  typeButtonSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  typeText: {
    ...typography.buttonSmall,
    color: colors.textPrimary,
  },
  typeTextSelected: {
    color: colors.surface,
    fontWeight: '700',
  },
  field: {
    marginBottom: spacing.md,
  },
  rowFields: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  label: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: 6,
    fontWeight: '600',
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    ...typography.bodyMedium,
    color: colors.textPrimary,
    backgroundColor: colors.surface,
  },
  inputError: {
    borderColor: colors.danger,
    backgroundColor: colors.dangerLight,
  },
  errorText: {
    ...typography.caption,
    color: colors.danger,
    marginTop: 4,
  },
  defaultCheckboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
    marginBottom: spacing.xl,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  defaultLabel: {
    ...typography.bodySmall,
    color: colors.textPrimary,
  },
  submitBtn: {
    width: '100%',
    marginTop: spacing.sm,
  },
});
