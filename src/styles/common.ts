import { StyleSheet } from 'react-native';
import { UI_COLORS, UI_SPACING, width, height } from '../utils/helpers';

export const commonStyles = StyleSheet.create({
  // Background and container styles
  backgroundImage: {
    flex: 1,
    width,
    height,
  },
  container: {
    flex: 1,
    backgroundColor: UI_COLORS.background,
    paddingTop: 100,
  },
  header: {
    alignItems: 'center',
    marginBottom: UI_SPACING.xl,
    paddingHorizontal: UI_SPACING.xl,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: UI_COLORS.text,
    marginBottom: UI_SPACING.xs,
  },
  subtitle: {
    fontSize: 16,
    color: UI_COLORS.text,
    textAlign: 'center',
  },
  
  // Scroll view styles
  scrollView: {
    flex: 1,
    padding: UI_SPACING.xl,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  
  // Section styles
  section: {
    marginBottom: UI_SPACING.xl,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: UI_COLORS.text,
    marginBottom: UI_SPACING.lg,
  },
  
  // Card styles
  card: {
    backgroundColor: UI_COLORS.card,
    borderRadius: 10,
    padding: UI_SPACING.lg,
    marginBottom: UI_SPACING.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: UI_SPACING.md,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: UI_COLORS.text,
  },
  cardStatus: {
    fontSize: 14,
    color: UI_COLORS.success,
  },
  
  // Progress bar styles
  progressContainer: {
    alignItems: 'center',
  },
  progressLabel: {
    fontSize: 12,
    color: UI_COLORS.text,
    marginBottom: UI_SPACING.xs,
    fontWeight: '600',
  },
  progressBar: {
    width: '100%',
    height: 10,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 5,
    overflow: 'hidden',
    marginBottom: UI_SPACING.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: UI_COLORS.primary,
    borderRadius: 5,
  },
  progressText: {
    fontSize: 12,
    color: UI_COLORS.text,
  },
  
  // Button styles
  button: {
    backgroundColor: UI_COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: UI_SPACING.xl,
    borderRadius: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  buttonText: {
    color: UI_COLORS.text,
    fontSize: 14,
    fontWeight: '600',
  },
  secondaryButton: {
    backgroundColor: UI_COLORS.secondary,
    borderWidth: 1,
    borderColor: UI_COLORS.border,
  },
  
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#333333',
    borderRadius: 16,
    padding: UI_SPACING.xl,
    width: '90%',
    maxWidth: 400,
    maxHeight: '80%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: UI_COLORS.text,
    marginBottom: UI_SPACING.lg,
    textAlign: 'center',
  },
  
  // Input styles
  inputLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: UI_COLORS.text,
    marginBottom: UI_SPACING.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: UI_COLORS.border,
    borderRadius: 10,
    padding: UI_SPACING.md,
    fontSize: 14,
    color: UI_COLORS.text,
    backgroundColor: '#2a2a2a',
    marginBottom: UI_SPACING.lg,
  },
  
  // Text styles
  text: {
    fontSize: 14,
    color: UI_COLORS.text,
    marginBottom: UI_SPACING.xs,
  },
  textSecondary: {
    fontSize: 14,
    color: UI_COLORS.textSecondary,
    marginBottom: UI_SPACING.xs,
  },
  emptyText: {
    fontSize: 14,
    color: UI_COLORS.text,
    textAlign: 'center',
    marginTop: UI_SPACING.md,
  },
  
  // Stats grid styles
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: UI_SPACING.xl,
    flexWrap: 'wrap',
    gap: UI_SPACING.sm,
  },
  statCard: {
    backgroundColor: UI_COLORS.card,
    borderRadius: 10,
    padding: UI_SPACING.lg,
    alignItems: 'center',
    margin: 5,
    width: '45%',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: UI_COLORS.text,
    marginBottom: UI_SPACING.xs,
  },
  statLabel: {
    fontSize: 12,
    color: UI_COLORS.text,
    fontWeight: '500',
    textAlign: 'center',
  },
});
