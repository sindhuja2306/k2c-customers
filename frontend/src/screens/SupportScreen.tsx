import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  StatusBar,
  Linking,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { SupportCategory } from '../types/support';
import { supportService } from '../services/supportService';
import { mockFaqs } from '../data/mockFaqs';
import { useOrders } from '../store/OrderContext';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';
import { shadows } from '../theme/shadows';
import { APP_CONFIG } from '../constants/config';
import { PrimaryButton } from '../components/common/PrimaryButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Support'>;

const CATEGORIES: { key: SupportCategory; label: string }[] = [
  { key: 'PRODUCT_QUALITY', label: 'Produce Quality Issue' },
  { key: 'DELIVERY_DELAY', label: 'Delivery Delay' },
  { key: 'ORDER_ISSUE', label: 'Order Item Complaint' },
  { key: 'PAYMENT_ISSUE', label: 'Payment / Refund Query' },
  { key: 'REFUND_RETURN', label: 'Replacement Request' },
  { key: 'GENERAL_ENQUIRY', label: 'General Agri Enquiry' },
];

export const SupportScreen: React.FC<Props> = ({ navigation, route }) => {
  const { relatedOrderId } = route.params || {};
  const { orders } = useOrders();

  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<SupportCategory>('PRODUCT_QUALITY');
  const [selectedOrderId, setSelectedOrderId] = useState<string | undefined>(relatedOrderId);
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedTicketId, setSubmittedTicketId] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setExpandedFaqId((prev) => (prev === id ? null : id));
  };

  const handleCall = () => {
    Linking.openURL(`tel:${APP_CONFIG.supportPhone.replace(/\s+/g, '')}`);
  };

  const handleEmail = () => {
    Linking.openURL(`mailto:${APP_CONFIG.supportEmail}?subject=K2C Customer Inquiry`);
  };

  const handleSubmitTicket = async () => {
    if (!description.trim()) {
      Alert.alert('Description Required', 'Please enter details regarding your support request.');
      return;
    }

    setIsSubmitting(true);
    try {
      const ticket = await supportService.createTicket(
        selectedCategory,
        description.trim(),
        selectedOrderId
      );
      setSubmittedTicketId(ticket.ticketNumber);
      setDescription('');
    } catch {
      Alert.alert('Error', 'Unable to submit ticket. Please call customer helpline.');
    } finally {
      setIsSubmitting(false);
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
        <Text style={styles.headerTitle}>Help & Support</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Contact Channels Banner */}
        <View style={styles.channelsRow}>
          <TouchableOpacity style={styles.channelCard} onPress={handleCall} activeOpacity={0.8}>
            <View style={styles.channelIcon}>
              <Ionicons name="call" size={20} color={colors.primary} />
            </View>
            <Text style={styles.channelTitle}>Call Helpline</Text>
            <Text style={styles.channelSub}>{APP_CONFIG.supportPhone}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.channelCard} onPress={handleEmail} activeOpacity={0.8}>
            <View style={styles.channelIcon}>
              <Ionicons name="mail" size={20} color={colors.primary} />
            </View>
            <Text style={styles.channelTitle}>Email Desk</Text>
            <Text style={styles.channelSub}>{APP_CONFIG.supportEmail}</Text>
          </TouchableOpacity>
        </View>

        {/* Raise Ticket Form */}
        <View style={styles.ticketCard}>
          <Text style={styles.cardHeading}>Raise a Support Request</Text>
          <Text style={styles.cardSub}>
            We resolve all agricultural produce queries within 2-4 business hours.
          </Text>

          {submittedTicketId ? (
            <View style={styles.successBox}>
              <Ionicons name="checkmark-circle" size={36} color={colors.success} />
              <Text style={styles.successTitle}>Ticket Registered: {submittedTicketId}</Text>
              <Text style={styles.successDesc}>
                Thank you. Our agricultural care officer has received your query and will contact you on your registered mobile number shortly.
              </Text>
              <TouchableOpacity
                style={styles.newTicketBtn}
                onPress={() => setSubmittedTicketId(null)}
              >
                <Text style={styles.newTicketText}>Raise Another Ticket</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <View style={styles.form}>
              {/* Category Selection */}
              <Text style={styles.label}>Select Issue Category</Text>
              <View style={styles.categoryPills}>
                {CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat.key;
                  return (
                    <TouchableOpacity
                      key={cat.key}
                      style={[styles.catPill, isSelected && styles.catPillSelected]}
                      onPress={() => setSelectedCategory(cat.key)}
                    >
                      <Text style={[styles.catPillText, isSelected && styles.catPillTextSelected]}>
                        {cat.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Related Order Selection if user has orders */}
              {orders.length > 0 && (
                <View style={styles.field}>
                  <Text style={styles.label}>Related Order (Optional)</Text>
                  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.orderSelectScroll}>
                    <TouchableOpacity
                      style={[styles.orderChip, !selectedOrderId && styles.orderChipSelected]}
                      onPress={() => setSelectedOrderId(undefined)}
                    >
                      <Text style={[styles.orderChipText, !selectedOrderId && styles.orderChipTextSelected]}>
                        None
                      </Text>
                    </TouchableOpacity>
                    {orders.slice(0, 4).map((o) => (
                      <TouchableOpacity
                        key={o.id}
                        style={[styles.orderChip, selectedOrderId === o.id && styles.orderChipSelected]}
                        onPress={() => setSelectedOrderId(o.id)}
                      >
                        <Text
                          style={[
                            styles.orderChipText,
                            selectedOrderId === o.id && styles.orderChipTextSelected,
                          ]}
                        >
                          {o.orderNumber}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              )}

              {/* Description Input */}
              <View style={styles.field}>
                <Text style={styles.label}>Describe your issue / request</Text>
                <TextInput
                  style={styles.textArea}
                  placeholder="Tell us what went wrong (e.g., fruit quality, missing item, delivery concern)..."
                  placeholderTextColor={colors.textMuted}
                  multiline
                  numberOfLines={4}
                  value={description}
                  onChangeText={setDescription}
                  textAlignVertical="top"
                />
              </View>

              <PrimaryButton
                title={isSubmitting ? 'Registering...' : 'Submit Support Request'}
                onPress={handleSubmitTicket}
                isLoading={isSubmitting}
                style={styles.submitBtn}
              />
            </View>
          )}
        </View>

        {/* FAQs Section */}
        <View style={styles.faqSection}>
          <Text style={styles.faqHeading}>Frequently Asked Questions</Text>
          <View style={styles.faqList}>
            {mockFaqs.map((faq) => {
              const isExpanded = expandedFaqId === faq.id;

              return (
                <View key={faq.id} style={styles.faqItem}>
                  <TouchableOpacity
                    style={styles.faqHeader}
                    onPress={() => toggleFaq(faq.id)}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.faqQuestion}>{faq.question}</Text>
                    <Ionicons
                      name={isExpanded ? 'chevron-up' : 'chevron-down'}
                      size={18}
                      color={colors.primary}
                    />
                  </TouchableOpacity>

                  {isExpanded && (
                    <View style={styles.faqBody}>
                      <Text style={styles.faqAnswer}>{faq.answer}</Text>
                    </View>
                  )}
                </View>
              );
            })}
          </View>
        </View>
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
    gap: spacing.lg,
  },
  channelsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  channelCard: {
    flex: 1,
    backgroundColor: colors.surface,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.borderLight,
    alignItems: 'center',
    ...shadows.subtle,
  },
  channelIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primaryMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  channelTitle: {
    ...typography.buttonSmall,
    color: colors.textPrimary,
  },
  channelSub: {
    fontSize: 10,
    color: colors.textSecondary,
    marginTop: 2,
    textAlign: 'center',
  },
  ticketCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    ...shadows.subtle,
  },
  cardHeading: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  cardSub: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: 2,
    marginBottom: spacing.md,
  },
  form: {
    marginTop: spacing.xs,
  },
  label: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textSecondary,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  categoryPills: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  catPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  catPillSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  catPillText: {
    ...typography.caption,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  catPillTextSelected: {
    color: colors.surface,
    fontWeight: '700',
  },
  field: {
    marginBottom: spacing.md,
  },
  orderSelectScroll: {
    flexDirection: 'row',
    marginTop: 4,
  },
  orderChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
  },
  orderChipSelected: {
    backgroundColor: colors.primaryMuted,
    borderColor: colors.primary,
  },
  orderChipText: {
    fontSize: 11,
    color: colors.textSecondary,
  },
  orderChipTextSelected: {
    color: colors.primaryDark,
    fontWeight: '700',
  },
  textArea: {
    minHeight: 100,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    ...typography.bodyMedium,
    color: colors.textPrimary,
    backgroundColor: colors.background,
  },
  submitBtn: {
    width: '100%',
    marginTop: spacing.sm,
  },
  successBox: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  successTitle: {
    ...typography.h3,
    color: colors.primaryDark,
    marginTop: spacing.sm,
    marginBottom: spacing.xs,
  },
  successDesc: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
    marginBottom: spacing.lg,
  },
  newTicketBtn: {
    paddingVertical: spacing.sm,
  },
  newTicketText: {
    ...typography.buttonSmall,
    color: colors.primary,
  },
  faqSection: {
    marginTop: spacing.sm,
  },
  faqHeading: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  faqList: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.borderLight,
    overflow: 'hidden',
  },
  faqItem: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
  },
  faqQuestion: {
    ...typography.bodyMedium,
    fontWeight: '600',
    color: colors.textPrimary,
    flex: 1,
    paddingRight: spacing.sm,
  },
  faqBody: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
  },
  faqAnswer: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    lineHeight: 20,
  },
});
