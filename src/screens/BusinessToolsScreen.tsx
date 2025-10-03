import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  ImageBackground,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useStore } from '../store/useStore';
import { commonStyles, COLORS, SPACING, TYPOGRAPHY, BORDER_RADIUS, SHADOWS } from '../styles/common';
import { Customer, Order, OrderItem, Crop } from '../types';
import { formatDate, formatCurrency, validateDate, calculatePercentage } from '../utils/helpers';

interface BusinessTool {
  id: string;
  title: string;
  description: string;
  action: string;
  handler: () => void;
  icon: 'notifications-outline' | 'calculator-outline' | 'calendar-outline' | 'trending-up-outline' | 'bar-chart-outline';
  color: string;
}





export default function BusinessToolsScreen() {
  const { crops, tasks, addTask, addNotification } = useStore();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [customInput, setCustomInput] = useState('');

  // Customer and Order Management State
  const [customers, setCustomers] = useState<Customer[]>([
    {
      id: '1',
      name: 'John Smith',
      type: 'restaurant',
      contactPerson: 'John Smith',
      phone: '+1 (555) 123-4567',
      email: 'john@example.com',
      address: '123 Main St, Galway, Ireland',
      notes: 'Prefers morning delivery, loves arugula',
      createdAt: new Date('2024-01-15'),
      lastOrderDate: new Date('2024-08-20'),
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      type: 'cafe',
      contactPerson: 'Sarah Johnson',
      phone: '+1 (555) 987-6543',
      email: 'sarah@example.com',
      address: '456 Oak Ave, Galway, Ireland',
      notes: 'Weekly customer, prefers organic varieties',
      createdAt: new Date('2024-03-10'),
      lastOrderDate: new Date('2024-08-22'),
    },
  ]);

  const [orders, setOrders] = useState<Order[]>([
    {
      id: '1',
      customerId: '1',
      customerName: 'John Smith',
      items: [
        { cropType: 'arugula', quantity: 200, unitPrice: 15.00 },
        { cropType: 'radish', quantity: 100, unitPrice: 12.00 },
      ],
      totalAmount: 42.00,
      orderDate: new Date('2024-08-25'),
      deliveryDate: new Date('2024-08-27'),
      status: 'confirmed',
      deliveryAddress: '123 Main St, Galway, Ireland',
      notes: 'Morning delivery preferred',
    },
    {
      id: '2',
      customerId: '2',
      customerName: 'Sarah Johnson',
      items: [
        { cropType: 'sunflower', quantity: 300, unitPrice: 18.00 },
        { cropType: 'pea-shoots', quantity: 200, unitPrice: 16.00 },
      ],
      totalAmount: 86.00,
      orderDate: new Date('2024-08-24'),
      deliveryDate: new Date('2024-08-26'),
      status: 'preparing',
      deliveryAddress: '456 Oak Ave, Galway, Ireland',
      notes: 'Afternoon delivery',
    },
  ]);

  const [isAddCustomerModalVisible, setIsAddCustomerModalVisible] = useState(false);
  const [isAddOrderModalVisible, setIsAddOrderModalVisible] = useState(false);

  // Form states for new customer
  const [newCustomer, setNewCustomer] = useState<{
    name: string;
    type: 'restaurant' | 'cafe' | 'market' | 'retail';
    contactPerson: string;
    phone: string;
    email: string;
    address: string;
    notes: string;
  }>({
    name: '',
    type: 'restaurant',
    contactPerson: '',
    phone: '',
    email: '',
    address: '',
    notes: '',
  });

  // Form states for new order
  const [newOrder, setNewOrder] = useState<{
    customerId: string;
    items: Array<{
      cropType: Crop['type'];
      quantity: number;
      unitPrice: number;
    }>;
    deliveryDate: Date;
    deliveryAddress: string;
    notes: string;
  }>({
    customerId: '',
    items: [{ cropType: 'arugula', quantity: 100, unitPrice: 0 }],
    deliveryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    deliveryAddress: '',
    notes: '',
  });

  // State for automation tools
  const [isProfitModalVisible, setIsProfitModalVisible] = useState(false);
  const [isDeliveryModalVisible, setIsDeliveryModalVisible] = useState(false);
  const [profitInputs, setProfitInputs] = useState({
    quantity: '1000',
    price: '6.50',
    seedCost: '12.90',
    laborHours: '2',
    laborRate: '12',
    utilities: '5',
    packaging: '2',
  });
  const [deliveryRoute, setDeliveryRoute] = useState({
    date: new Date(),
    orders: [] as string[],
  });

  // Initialize state for modals
  const [isYieldModalVisible, setIsYieldModalVisible] = useState(false);
  const [isMarketingModalVisible, setIsMarketingModalVisible] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [filteredCustomers, setFilteredCustomers] = useState<Customer[]>([]);
  const [isCustomerListModalVisible, setIsCustomerListModalVisible] = useState(false);
  const [isOrderAnalyticsModalVisible, setIsOrderAnalyticsModalVisible] = useState(false);
  const [isActiveOrdersModalVisible, setIsActiveOrdersModalVisible] = useState(false);

  // Filter customers based on search query
    const handleSearch = (text: string) => {
    setSearchQuery(text);
    if (!text.trim()) {
      setFilteredCustomers([]);
      return;
    }

    const searchText = text.toLowerCase();
    const filtered = customers.filter(customer =>
      customer.name.toLowerCase().includes(searchText) ||
      customer.phone.includes(searchText) ||
      customer.email.toLowerCase().includes(searchText) ||
      customer.address.toLowerCase().includes(searchText) ||
      customer.contactPerson.toLowerCase().includes(searchText)
    );
    setFilteredCustomers(filtered);
  };



  const businessTools = useMemo(() => [
    {
      id: 'customer-reminder',
      title: 'Customer Reminder System',
      description: 'Create follow-up tasks for all customers and schedule weekly check-ins',
      action: 'Set up reminders',
      handler: setCustomerReminders,
      icon: 'notifications-outline',
      color: COLORS.primary,
    },
    {
      id: 'profit-calculator',
      title: 'Profit Calculator',
      description: 'Calculate costs, revenue, and profit margins for different microgreen varieties',
      action: 'Calculate profits',
      handler: () => setIsProfitModalVisible(true),
      icon: 'calculator-outline',
      color: COLORS.success,
    },
    {
      id: 'delivery-scheduler',
      title: 'Delivery Scheduler',
      description: 'Plan and optimize delivery routes for multiple customers',
      action: 'Schedule deliveries',
      handler: () => setIsDeliveryModalVisible(true),
      icon: 'calendar-outline',
      color: COLORS.warning,
    },
    {
      id: 'yield-tracker',
      title: 'Yield Tracker',
      description: 'Track and analyze crop yields, success rates, and growth performance',
      action: 'Track Yields',
      handler: () => setIsYieldModalVisible(true),
      icon: 'trending-up-outline',
      color: COLORS.secondary,
    },
    {
      id: 'marketing-tools',
      title: 'Marketing Tools',
      description: 'Track customer growth, order performance, and retention metrics',
      action: 'View Marketing',
      handler: () => setIsMarketingModalVisible(true),
      icon: 'bar-chart-outline',
      color: COLORS.info,
    },

  ], []);

  const addCustomer = () => {
    if (!newCustomer.name.trim() || !newCustomer.phone.trim() || !newCustomer.contactPerson.trim()) {
      Alert.alert('Error', 'Name, phone, and contact person are required');
      return;
    }

    const customer: Customer = {
      id: Date.now().toString(),
      name: newCustomer.name,
      type: newCustomer.type,
      contactPerson: newCustomer.contactPerson,
      phone: newCustomer.phone,
      email: newCustomer.email,
      address: newCustomer.address,
      notes: newCustomer.notes,
      createdAt: new Date(),
    };

    setCustomers([...customers, customer]);
    setNewCustomer({
      name: '',
      type: 'restaurant' as const,
      contactPerson: '',
      phone: '',
      email: '',
      address: '',
      notes: '',
    });
    setIsAddCustomerModalVisible(false);

    addNotification({
      title: 'Customer Added',
      message: `${customer.name} has been added to your customer list`,
      type: 'success',
      isRead: false,
    });

    Alert.alert('Success', 'Customer added successfully!');
  };

  const addOrder = () => {
    if (!newOrder.customerId) {
      Alert.alert('Error', 'Please select a customer');
      return;
    }

    if (newOrder.items.length === 0 || !newOrder.items.some(item => item.cropType && item.quantity > 0 && item.unitPrice > 0)) {
      Alert.alert('Error', 'Please add at least one valid item with crop type, quantity (in grams), and price per 100g');
      return;
    }

    const customer = customers.find(c => c.id === newOrder.customerId);
    if (!customer) return;

    const totalAmount = newOrder.items.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);

    const order: Order = {
      id: Date.now().toString(),
      customerId: newOrder.customerId,
      customerName: customer.name,
      items: newOrder.items.filter(item => item.cropType && item.unitPrice > 0),
      totalAmount,
      orderDate: new Date(),
      deliveryDate: newOrder.deliveryDate,
      status: 'pending',
      deliveryAddress: newOrder.deliveryAddress || customer.address,
      notes: newOrder.notes,
    };

    setOrders([...orders, order]);

    // Update customer stats
    setCustomers(customers.map(c => 
      c.id === newOrder.customerId 
        ? { 
            ...c, 
            lastOrderDate: new Date()
          }
        : c
    ));

    setNewOrder({
      customerId: '',
      items: [{ cropType: 'arugula' as const, quantity: 100, unitPrice: 0 }],
      deliveryDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      deliveryAddress: '',
      notes: '',
    });
    setIsAddOrderModalVisible(false);

    addNotification({
      title: 'Order Created',
      message: `New order for ${customer.name} - €${totalAmount.toFixed(2)}`,
      type: 'success',
      isRead: false,
    });

    Alert.alert('Success', 'Order created successfully!');
  };

  const addOrderItem = () => {
    setNewOrder({
      ...newOrder,
      items: [...newOrder.items, { cropType: 'arugula' as const, quantity: 100, unitPrice: 0 }]
    });
  };

  const removeOrderItem = (index: number) => {
    if (newOrder.items.length > 1) {
      const newItems = newOrder.items.filter((_, i) => i !== index);
      setNewOrder({ ...newOrder, items: newItems });
    }
  };

  const validateOrderItem = (item: typeof newOrder.items[0]): { isValid: boolean; error?: string } => {
    if (!item.cropType) {
      return { isValid: false, error: 'Crop type is required' };
    }
    if (item.quantity <= 0) {
      return { isValid: false, error: 'Quantity (in grams) must be greater than 0' };
    }
    if (item.unitPrice <= 0) {
      return { isValid: false, error: 'Price per 100g must be greater than 0' };
    }
    return { isValid: true };
  };

  const updateOrderItem = (index: number, field: 'cropType' | 'quantity' | 'unitPrice', value: string | number) => {
    const newItems = [...newOrder.items];
    const newItem = { ...newItems[index] };
    
    // Validate the new values
    if (field === 'quantity' || field === 'unitPrice') {
      const numValue = typeof value === 'string' ? parseFloat(value) : value;
      if (isNaN(numValue) || numValue <= 0) {
        return; // Don't update if invalid
      }
      newItem[field] = numValue;
    } else if (field === 'cropType') {
      // Ensure cropType is a valid crop type
      if (typeof value === 'string') {
        newItem.cropType = value as Crop['type'];
      }
    }
    
    newItems[index] = newItem;
    setNewOrder({ ...newOrder, items: newItems });
  };







  const setCustomerReminders = () => {
    // Create reminder tasks for all customers
    customers.forEach(customer => {
      // Create a reminder task for each customer
      const reminderTask = {
        title: `Follow up with ${customer.name}`,
        description: `Check in with ${customer.contactPerson} about their microgreens needs`,
        type: 'maintenance' as const,
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
        priority: 'medium' as const,
        status: 'pending' as const,
      };
      
      addTask(reminderTask);
    });
    
    // Create a recurring reminder system
    const recurringReminder = {
      title: 'Weekly Customer Follow-up',
      description: 'Systematically check in with all customers about their microgreens needs',
      type: 'maintenance' as const,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 1 week from now
      priority: 'high' as const,
      status: 'pending' as const,
    };
    
    addTask(recurringReminder);
    
    addNotification({
      title: 'Customer Reminder System',
      message: `Created ${customers.length + 1} reminder tasks for customer follow-ups`,
      type: 'success',
      isRead: false,
    });
    
    Alert.alert('Success', `Customer reminder system configured! Created ${customers.length + 1} reminder tasks.`);
  };

  const handleDailyCheck = () => {
    const task = {
      title: 'Daily Farm Check',
      description: 'Check all crops, water levels, and growing conditions',
      type: 'maintenance' as const,
      dueDate: new Date(),
      priority: 'high' as const,
      status: 'pending' as const,
    };
    
    addTask(task);
    addNotification({
      title: 'Daily Task Created',
      message: 'Daily farm check task has been added to your task list',
      type: 'success',
      isRead: false,
    });
    
    Alert.alert('Task Created', 'Daily farm check task has been added!');
  };

  const handleWeeklyInventory = () => {
    const task = {
      title: 'Weekly Inventory Count',
      description: 'Count all microgreens, check supplies, and plan next week',
      type: 'maintenance' as const,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      priority: 'medium' as const,
      status: 'pending' as const,
    };
    
    addTask(task);
    addNotification({
      title: 'Weekly Task Created',
      message: 'Weekly inventory count task has been scheduled for next week',
      type: 'success',
      isRead: false,
    });
    
    Alert.alert('Task Created', 'Weekly inventory count task has been scheduled!');
  };

  return (
    <ImageBackground
      source={require('../../assets/logo.png')}
      style={commonStyles.container}
      resizeMode="center"
    >
      <View style={commonStyles.container}>
        <View style={commonStyles.header}>
          <Text style={commonStyles.headerTitle}>Business Tools</Text>
          <Text style={commonStyles.headerSubtitle}>Automate your microgreens business operations</Text>
        </View>

        <ScrollView 
          style={commonStyles.content} 
          showsVerticalScrollIndicator={true}
        >
          {/* Customer Management Section */}
          <View style={commonStyles.section}>
            <View style={styles.sectionHeader}>
            <Text style={commonStyles.sectionTitle}>Customer Management</Text>
              <TouchableOpacity 
                style={styles.refreshButton}
                onPress={() => {
                  // Add refresh animation and recalculate stats
                  Alert.alert('Refreshed', 'Statistics updated successfully');
                }}
              >
                <Ionicons name="refresh-outline" size={24} color={COLORS.primary} />
              </TouchableOpacity>
            </View>
            
            {/* Quick Stats */}
            <View style={styles.statsGrid}>
              <TouchableOpacity 
                style={[styles.statCard, styles.statCardHighlight]}
                onPress={() => setIsCustomerListModalVisible(true)}
              >
                <View style={styles.statIconContainer}>
                  <Ionicons name="people" size={24} color={COLORS.primary} />
                </View>
                <Text style={styles.statNumber}>{customers.length}</Text>
                <Text style={styles.statLabel}>Total Customers</Text>
                <Text style={styles.statTrend}>
                  {customers.filter(c => 
                    new Date(c.createdAt).getMonth() === new Date().getMonth()
                  ).length} new this month
                </Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.statCard}
                onPress={() => setIsOrderAnalyticsModalVisible(true)}
              >
                <View style={styles.statIconContainer}>
                  <Ionicons name="cart" size={24} color={COLORS.secondary} />
              </View>
                <Text style={[styles.statNumber, { color: COLORS.secondary }]}>{orders.length}</Text>
                <Text style={styles.statLabel}>Total Orders</Text>
                <Text style={styles.statTrend}>
                  {orders.filter(o => 
                    new Date(o.orderDate).getMonth() === new Date().getMonth()
                  ).length} this month
                </Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.statCard}
                onPress={() => setIsOrderAnalyticsModalVisible(true)}
              >
                <View style={styles.statIconContainer}>
                  <Ionicons name="cash" size={24} color={COLORS.success} />
              </View>
                <Text style={[styles.statNumber, { color: COLORS.success }]}>
                  {formatCurrency(orders.reduce((sum, order) => sum + order.totalAmount, 0))}
                </Text>
                <Text style={styles.statLabel}>Total Revenue</Text>
                <Text style={styles.statTrend}>
                  {formatCurrency(orders
                    .filter(o => new Date(o.orderDate).getMonth() === new Date().getMonth())
                    .reduce((sum, o) => sum + o.totalAmount, 0)
                  )} this month
                </Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.statCard}
                onPress={() => setIsActiveOrdersModalVisible(true)}
              >
                <View style={styles.statIconContainer}>
                  <Ionicons name="timer" size={24} color={COLORS.warning} />
              </View>
                <Text style={[styles.statNumber, { color: COLORS.warning }]}>
                  {orders.filter(order => order.status === 'pending' || order.status === 'confirmed').length}
                </Text>
                <Text style={styles.statLabel}>Active Orders</Text>
                <Text style={styles.statTrend}>
                  {orders.filter(o => o.status === 'preparing').length} preparing
                </Text>
              </TouchableOpacity>
            </View>



            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={[styles.actionButton, styles.primaryButton]}
                onPress={() => setIsAddCustomerModalVisible(true)}
              >
                <Text style={styles.actionButtonText}>➕ Add Customer</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.actionButton, styles.secondaryButton]}
                onPress={() => setIsAddOrderModalVisible(true)}
              >
                <Text style={styles.actionButtonText}>📦 New Order</Text>
              </TouchableOpacity>
            </View>

            {/* Recent Orders */}
            <View style={styles.ordersSection}>
              <Text style={styles.subsectionTitle}>Recent Orders</Text>
              {orders.slice(0, 3).map((order) => (
                <View key={order.id} style={styles.orderCard}>
                  <View style={styles.orderHeader}>
                    <Text style={styles.orderCustomerName}>{order.customerName}</Text>
                    <Text style={styles.orderStatus}>{order.status.toUpperCase()}</Text>
                  </View>
                  <View style={styles.orderDetails}>
                    <Text style={styles.orderItems}>
                    {order.items.map(item => `${item.cropType} (${item.quantity}g)`).join(', ')}
                    </Text>
                    <Text style={styles.orderTotal}>{formatCurrency(order.totalAmount)}</Text>
                  </View>
                  <View style={styles.orderDates}>
                    <Text style={styles.orderDate}>Order: {formatDate(order.orderDate)}</Text>
                    <Text style={styles.deliveryDate}>Delivery: {order.deliveryDate ? formatDate(order.deliveryDate) : 'TBD'}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          {/* Business Automation Tools */}
          <View style={commonStyles.section}>
            <Text style={commonStyles.sectionTitle}>Business Automation</Text>
            
            {businessTools.map((tool) => (
                <TouchableOpacity 
                key={tool.id} 
                style={[styles.toolCard, { borderLeftColor: tool.color, borderLeftWidth: 4 }]}
                onPress={tool.handler}
              >
                <View style={styles.toolHeader}>
                  <View style={[styles.toolIconContainer, { backgroundColor: `${tool.color}20` }]}>
                    <Ionicons name={tool.icon as any} size={24} color={tool.color} />
                  </View>
                  <Text style={styles.toolTitle}>{tool.title}</Text>
                </View>
                <Text style={styles.toolDescription}>{tool.description}</Text>
                <View style={styles.toolFooter}>
                  <Text style={[styles.toolActionText, { color: tool.color }]}>{tool.action}</Text>
                  <Ionicons name="chevron-forward" size={20} color={tool.color} />
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Quick Actions */}
          <View style={commonStyles.section}>
            <Text style={commonStyles.sectionTitle}>Quick Actions</Text>
            
            <View style={styles.quickActions}>
              <TouchableOpacity
                style={styles.quickActionButton}
                onPress={handleDailyCheck}
              >
                <Text style={styles.quickActionText}>📋 Daily Check</Text>
                <Text style={styles.quickActionSubtext}>Add today's task</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={styles.quickActionButton}
                onPress={handleWeeklyInventory}
              >
                <Text style={styles.quickActionText}>📊 Weekly Count</Text>
                <Text style={styles.quickActionSubtext}>Schedule for next week</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>

        {/* Custom Tool Modal */}
        <Modal
          visible={isModalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setIsModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Custom Reminder Scheduler</Text>
              <Text style={commonStyles.inputLabel}>Enter custom reminder message:</Text>
              <TextInput
                style={commonStyles.input}
                value={customInput}
                onChangeText={setCustomInput}
                placeholder="e.g., Check inventory levels for next week's orders"
                placeholderTextColor="#9ca3af"
                multiline
                numberOfLines={3}
              />
              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => setIsModalVisible(false)}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, styles.saveButton]}
                  onPress={() => {
                    if (customInput.trim()) {
                      // Create a custom reminder task
                      const customTask = {
                        title: 'Custom Reminder',
                        description: customInput,
                        type: 'maintenance' as const,
                        dueDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
                        priority: 'medium' as const,
                        status: 'pending' as const,
                      };
                      
                      addTask(customTask);
                      addNotification({
                        title: 'Custom Reminder Created',
                        message: 'Your custom reminder has been scheduled for tomorrow',
                        type: 'success',
                        isRead: false,
                      });
                      
                      setCustomInput('');
                      setIsModalVisible(false);
                      Alert.alert('Success', 'Custom reminder scheduled for tomorrow!');
                    }
                  }}
                >
                  <Text style={styles.saveButtonText}>Schedule Reminder</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Add Customer Modal */}
        <Modal
          visible={isAddCustomerModalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setIsAddCustomerModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Add New Customer</Text>
              
              <Text style={commonStyles.inputLabel}>Customer Name *</Text>
              <TextInput
                style={commonStyles.input}
                value={newCustomer.name}
                onChangeText={(text) => setNewCustomer({...newCustomer, name: text})}
                placeholder="Enter customer name"
                placeholderTextColor="#9ca3af"
              />

              <Text style={commonStyles.inputLabel}>Customer Type *</Text>
              <View style={styles.typeSelector}>
                {(['restaurant', 'cafe', 'market', 'retail'] as const).map((type) => (
                  <TouchableOpacity
                    key={type}
                    style={[
                      styles.typeOption,
                      newCustomer.type === type && styles.typeOptionSelected
                    ]}
                    onPress={() => setNewCustomer({...newCustomer, type})}
                  >
                    <Text style={[
                      styles.typeOptionText,
                      newCustomer.type === type && styles.typeOptionTextSelected
                    ]}>
                      {type.charAt(0).toUpperCase() + type.slice(1)}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={commonStyles.inputLabel}>Contact Person</Text>
              <TextInput
                style={commonStyles.input}
                value={newCustomer.contactPerson}
                onChangeText={(text) => setNewCustomer({...newCustomer, contactPerson: text})}
                placeholder="Enter contact person name"
                placeholderTextColor="#9ca3af"
              />

              <Text style={commonStyles.inputLabel}>Phone Number *</Text>
              <TextInput
                style={commonStyles.input}
                value={newCustomer.phone}
                onChangeText={(text) => setNewCustomer({...newCustomer, phone: text})}
                placeholder="Enter phone number"
                placeholderTextColor="#9ca3af"
                keyboardType="phone-pad"
              />

              <Text style={commonStyles.inputLabel}>Email</Text>
              <TextInput
                style={commonStyles.input}
                value={newCustomer.email}
                onChangeText={(text) => setNewCustomer({...newCustomer, email: text})}
                placeholder="Enter email address"
                placeholderTextColor="#9ca3af"
                keyboardType="email-address"
              />

              <Text style={commonStyles.inputLabel}>Address</Text>
              <TextInput
                style={commonStyles.input}
                value={newCustomer.address}
                onChangeText={(text) => setNewCustomer({...newCustomer, address: text})}
                placeholder="Enter delivery address"
                placeholderTextColor="#9ca3af"
                multiline
                numberOfLines={2}
              />



              <Text style={commonStyles.inputLabel}>Notes</Text>
              <TextInput
                style={commonStyles.input}
                value={newCustomer.notes}
                onChangeText={(text) => setNewCustomer({...newCustomer, notes: text})}
                placeholder="Any special notes about this customer"
                placeholderTextColor="#9ca3af"
                multiline
                numberOfLines={3}
              />

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => setIsAddCustomerModalVisible(false)}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, styles.saveButton]}
                  onPress={addCustomer}
                >
                  <Text style={styles.saveButtonText}>Add Customer</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Add Order Modal */}
        <Modal
          visible={isAddOrderModalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setIsAddOrderModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Create New Order</Text>
              
              <Text style={commonStyles.inputLabel}>Select Customer *</Text>
              <View style={styles.customerSelector}>
                <ScrollView>
                {customers.map((customer) => (
                  <TouchableOpacity
                    key={customer.id}
                    style={[
                      styles.customerOption,
                      newOrder.customerId === customer.id && styles.customerOptionSelected
                    ]}
                    onPress={() => setNewOrder({...newOrder, customerId: customer.id})}
                  >
                      <Text style={[
                        styles.customerOptionText,
                        newOrder.customerId === customer.id && styles.customerOptionSelectedText
                      ]}>{customer.name}</Text>
                  </TouchableOpacity>
                ))}
                </ScrollView>
              </View>

              <Text style={commonStyles.inputLabel}>Delivery Date</Text>
              <TextInput
                style={commonStyles.input}
                value={formatDate(newOrder.deliveryDate)}
                onChangeText={(text) => {
                  try {
                    // Parse date in DD/MM/YYYY format
                    const [day, month, year] = text.split('/').map(Number);
                    if (!day || !month || !year) return;
                    
                    const date = new Date(year, month - 1, day);
                  if (!isNaN(date.getTime())) {
                      // Validate date is not in the past
                      const today = new Date();
                      today.setHours(0, 0, 0, 0);
                      
                      if (date < today) {
                        Alert.alert('Invalid Date', 'Delivery date cannot be in the past');
                        return;
                      }
                      
                    setNewOrder({...newOrder, deliveryDate: date});
                    }
                  } catch (error) {
                    // Invalid date format
                    return;
                  }
                }}
                placeholder="DD/MM/YYYY"
                placeholderTextColor="#9ca3af"
              />

              <Text style={commonStyles.inputLabel}>Delivery Address</Text>
              <TextInput
                style={commonStyles.input}
                value={newOrder.deliveryAddress}
                onChangeText={(text) => setNewOrder({...newOrder, deliveryAddress: text})}
                placeholder="Enter delivery address"
                placeholderTextColor="#9ca3af"
                multiline
                numberOfLines={2}
              />

              <Text style={commonStyles.inputLabel}>Order Items</Text>
              {newOrder.items.map((item, index) => (
                <View key={index} style={styles.orderItemForm}>
                  <View style={styles.orderItemRow}>
                    <TextInput
                      style={[styles.orderItemInput, { flex: 2 }]}
                      value={item.cropType}
                      onChangeText={(text) => updateOrderItem(index, 'cropType', text)}
                      placeholder="e.g., arugula, radish"
                      placeholderTextColor="#9ca3af"
                    />
                    <TextInput
                      style={[styles.orderItemInput, { flex: 1 }]}
                      value={item.quantity.toString()}
                      onChangeText={(text) => {
                        const quantity = parseInt(text);
                        if (!isNaN(quantity) && quantity > 0) {
                          updateOrderItem(index, 'quantity', quantity);
                        }
                      }}
                      placeholder="Grams"
                      placeholderTextColor="#9ca3af"
                      keyboardType="numeric"
                    />
                    <TextInput
                      style={[styles.orderItemInput, { flex: 1 }]}
                      value={item.unitPrice.toString()}
                      onChangeText={(text) => updateOrderItem(index, 'unitPrice', parseFloat(text) || 0)}
                      placeholder="€/100g"
                      placeholderTextColor="#9ca3af"
                      keyboardType="numeric"
                    />
                    {newOrder.items.length > 1 && (
                      <TouchableOpacity
                        style={styles.removeItemButton}
                        onPress={() => removeOrderItem(index)}
                      >
                        <Text style={styles.removeItemText}>×</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              ))}
              
              <TouchableOpacity style={styles.addItemButton} onPress={addOrderItem}>
                <Text style={styles.addItemText}>+ Add Item</Text>
              </TouchableOpacity>

              <Text style={commonStyles.inputLabel}>Order Notes</Text>
              <TextInput
                style={commonStyles.input}
                value={newOrder.notes}
                onChangeText={(text) => setNewOrder({...newOrder, notes: text})}
                placeholder="Any special instructions for this order"
                placeholderTextColor="#9ca3af"
                multiline
                numberOfLines={3}
              />

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => setIsAddOrderModalVisible(false)}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, styles.saveButton]}
                  onPress={addOrder}
                >
                  <Text style={styles.saveButtonText}>Create Order</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>


        {/* Profit Calculator Modal */}
        <Modal
          visible={isProfitModalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setIsProfitModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Profit Calculator</Text>

              <Text style={commonStyles.inputLabel}>Quantity (grams)</Text>
              <TextInput
                style={commonStyles.input}
                value={profitInputs.quantity}
                onChangeText={(text) => setProfitInputs({...profitInputs, quantity: text})}
                keyboardType="numeric"
                placeholder="Enter quantity in grams"
              />

              <Text style={commonStyles.inputLabel}>Selling Price (per 100g)</Text>
              <TextInput
                style={commonStyles.input}
                value={profitInputs.price}
                onChangeText={(text) => setProfitInputs({...profitInputs, price: text})}
                keyboardType="numeric"
                placeholder="Enter selling price"
              />

              <Text style={commonStyles.inputLabel}>Seed Cost</Text>
              <TextInput
                style={commonStyles.input}
                value={profitInputs.seedCost}
                onChangeText={(text) => setProfitInputs({...profitInputs, seedCost: text})}
                keyboardType="numeric"
                placeholder="Enter seed cost"
              />

              <Text style={commonStyles.inputLabel}>Labor Hours</Text>
              <TextInput
                style={commonStyles.input}
                value={profitInputs.laborHours}
                onChangeText={(text) => setProfitInputs({...profitInputs, laborHours: text})}
                keyboardType="numeric"
                placeholder="Enter labor hours"
              />

              <Text style={commonStyles.inputLabel}>Labor Rate (per hour)</Text>
              <TextInput
                style={commonStyles.input}
                value={profitInputs.laborRate}
                onChangeText={(text) => setProfitInputs({...profitInputs, laborRate: text})}
                keyboardType="numeric"
                placeholder="Enter labor rate"
              />

              <Text style={commonStyles.inputLabel}>Utilities Cost</Text>
              <TextInput
                style={commonStyles.input}
                value={profitInputs.utilities}
                onChangeText={(text) => setProfitInputs({...profitInputs, utilities: text})}
                keyboardType="numeric"
                placeholder="Enter utilities cost"
              />

              <Text style={commonStyles.inputLabel}>Packaging Cost</Text>
              <TextInput
                style={commonStyles.input}
                value={profitInputs.packaging}
                onChangeText={(text) => setProfitInputs({...profitInputs, packaging: text})}
                keyboardType="numeric"
                placeholder="Enter packaging cost"
              />

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => setIsProfitModalVisible(false)}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, styles.saveButton]}
                  onPress={() => {
                    // Calculate profits
                    const quantity = parseFloat(profitInputs.quantity);
                    const pricePerGram = parseFloat(profitInputs.price) / 100;
                    const revenue = quantity * pricePerGram;
                    
                    const costs = {
                      seeds: parseFloat(profitInputs.seedCost),
                      labor: parseFloat(profitInputs.laborHours) * parseFloat(profitInputs.laborRate),
                      utilities: parseFloat(profitInputs.utilities),
                      packaging: parseFloat(profitInputs.packaging)
                    };
                    
                    const totalCost = Object.values(costs).reduce((sum, cost) => sum + cost, 0);
                    const profit = revenue - totalCost;
                    const marginPercent = (profit / revenue) * 100;

                    Alert.alert(
                      'Profit Calculation',
                      `Revenue: €${revenue.toFixed(2)}\n` +
                      `Costs:\n` +
                      `- Seeds: €${costs.seeds.toFixed(2)}\n` +
                      `- Labor: €${costs.labor.toFixed(2)}\n` +
                      `- Utilities: €${costs.utilities.toFixed(2)}\n` +
                      `- Packaging: €${costs.packaging.toFixed(2)}\n` +
                      `Total Cost: €${totalCost.toFixed(2)}\n` +
                      `Profit: €${profit.toFixed(2)}\n` +
                      `Profit Margin: ${marginPercent.toFixed(1)}%`
                    );

                    setIsProfitModalVisible(false);
                  }}
                >
                  <Text style={styles.saveButtonText}>Calculate</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Delivery Scheduler Modal */}
        <Modal
          visible={isDeliveryModalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setIsDeliveryModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Delivery Scheduler</Text>

              <Text style={commonStyles.inputLabel}>Delivery Date</Text>
              <TextInput
                style={commonStyles.input}
                value={formatDate(deliveryRoute.date)}
                onChangeText={(text) => {
                  const [day, month, year] = text.split('/').map(Number);
                  const date = new Date(year, month - 1, day);
                  if (!isNaN(date.getTime())) {
                    setDeliveryRoute({...deliveryRoute, date});
                  }
                }}
                placeholder="DD/MM/YYYY"
              />

              <Text style={commonStyles.inputLabel}>Select Orders for Delivery</Text>
              <ScrollView style={styles.orderSelector}>
                {orders
                  .filter(order => order.status === 'confirmed' || order.status === 'preparing')
                  .map(order => (
                    <TouchableOpacity
                      key={order.id}
                      style={[
                        styles.orderOption,
                        deliveryRoute.orders.includes(order.id) && styles.orderOptionSelected
                      ]}
                      onPress={() => {
                        const newOrders = deliveryRoute.orders.includes(order.id)
                          ? deliveryRoute.orders.filter(id => id !== order.id)
                          : [...deliveryRoute.orders, order.id];
                        setDeliveryRoute({...deliveryRoute, orders: newOrders});
                      }}
                    >
                      <Text style={[
                        styles.orderOptionText,
                        deliveryRoute.orders.includes(order.id) && styles.orderOptionSelectedText
                      ]}>
                        {order.customerName} - {formatCurrency(order.totalAmount)}
                      </Text>
                    </TouchableOpacity>
                  ))
                }
              </ScrollView>

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => setIsDeliveryModalVisible(false)}
                >
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, styles.saveButton]}
                  onPress={() => {
                    // Create delivery tasks and notifications
                    deliveryRoute.orders.forEach(orderId => {
                      const order = orders.find(o => o.id === orderId);
                      if (!order) return;

                      // Add delivery task
                      addTask({
                        title: `Deliver to ${order.customerName}`,
                        description: `Deliver order #${order.id} - ${order.items.map(item => `${item.cropType} (${item.quantity}g)`).join(', ')}`,
                        type: 'delivery',
                        status: 'pending',
                        priority: 'high',
                        dueDate: deliveryRoute.date
                      });

                      // Add notification
                      addNotification({
                        title: 'Delivery Scheduled',
                        message: `Delivery scheduled for ${order.customerName} on ${formatDate(deliveryRoute.date)}`,
                        type: 'info',
                        isRead: false
                      });
                    });

                    setIsDeliveryModalVisible(false);
                    Alert.alert('Success', 'Delivery route has been scheduled!');
                  }}
                >
                  <Text style={styles.saveButtonText}>Schedule</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Yield Tracker Modal */}
        <Modal
          visible={isYieldModalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setIsYieldModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Yield Tracker</Text>
              
              <View style={styles.yieldStats}>
                <View style={styles.yieldStatCard}>
                  <Text style={styles.yieldStatNumber}>
                    {(crops || []).filter(crop => crop.status === 'harvested').length}
                  </Text>
                  <Text style={styles.yieldStatLabel}>Total Harvests</Text>
                </View>
                <View style={styles.yieldStatCard}>
                  <Text style={styles.yieldStatNumber}>
                    {calculatePercentage(
                      (crops || []).filter(crop => crop.status === 'harvested').length,
                      (crops || []).length
                    ).toFixed(1)}%
                  </Text>
                  <Text style={styles.yieldStatLabel}>Success Rate</Text>
                </View>
                <View style={styles.yieldStatCard}>
                  <Text style={styles.yieldStatNumber}>
                    {(crops || [])
                      .filter(crop => crop.status === 'harvested')
                      .reduce((total, crop) => total + (crop.harvestedQuantity || crop.quantity || 0), 0)}g
                  </Text>
                  <Text style={styles.yieldStatLabel}>Total Yield</Text>
                </View>
              </View>

              {/* Debug Info - Remove this after testing */}
              {__DEV__ && (
                <View style={styles.debugSection}>
                  <Text style={styles.debugTitle}>Debug Info:</Text>
                  <Text style={styles.debugText}>
                    Harvested crops: {crops.filter(crop => crop.status === 'harvested').length}
                  </Text>
                  <Text style={styles.debugText}>
                    Total yield: {(crops || [])
                      .filter(crop => crop.status === 'harvested')
                      .reduce((total, crop) => total + (crop.harvestedQuantity || crop.quantity || 0), 0)}g
                  </Text>
                  {crops.filter(crop => crop.status === 'harvested').map(crop => (
                    <Text key={crop.id} style={styles.debugText}>
                      {crop.name}: {crop.harvestedQuantity || crop.quantity || 0}g (harvested: {crop.harvestedQuantity ? 'Yes' : 'No'})
                    </Text>
                  ))}
                </View>
              )}

              <Text style={[commonStyles.sectionTitle, { marginTop: SPACING.lg }]}>Top Performing Crops</Text>
              <ScrollView style={styles.yieldList}>
                {(crops || [])
                  .filter(crop => crop.status === 'harvested')
                  .sort((a, b) => (b.harvestedQuantity || b.quantity || 0) - (a.harvestedQuantity || a.quantity || 0))
                  .slice(0, 5)
                  .map(crop => (
                    <View key={crop.id} style={styles.yieldItem}>
                      <View style={styles.yieldItemHeader}>
                        <Text style={styles.yieldItemName}>{crop.name}</Text>
                        <Text style={styles.yieldItemQuantity}>{crop.harvestedQuantity || crop.quantity || 0}g</Text>
                      </View>
                      <View style={styles.yieldItemDetails}>
                        <Text style={styles.yieldItemDate}>
                          Harvested: {formatDate(new Date(crop.expectedHarvestDate || Date.now()))}
                        </Text>
                        <Text style={styles.yieldItemGrowth}>
                          Growth Time: {Math.floor((new Date(crop.expectedHarvestDate || Date.now()).getTime() - new Date(crop.plantedDate).getTime()) / (1000 * 60 * 60 * 24))} days
                        </Text>
                      </View>
                    </View>
                  ))}
                {(!crops || crops.filter(crop => crop.status === 'harvested').length === 0) && (
                  <View style={styles.emptyState}>
                    <Text style={styles.emptyStateText}>No harvested crops yet</Text>
                  </View>
                )}
              </ScrollView>

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => setIsYieldModalVisible(false)}
                >
                  <Text style={styles.cancelButtonText}>Close</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.modalButton, styles.saveButton]}
                  onPress={() => {
                    // Export yield data
                    const yieldData = crops
                      .filter(crop => crop.status === 'harvested')
                      .map(crop => ({
                        name: crop.name,
                        seededQuantity: crop.quantity,
                        harvestedQuantity: crop.harvestedQuantity || crop.quantity || 0,
                        plantedDate: formatDate(new Date(crop.plantedDate)),
                        harvestedDate: formatDate(new Date(crop.expectedHarvestDate || Date.now())),
                        growthDays: Math.floor((new Date(crop.expectedHarvestDate || Date.now()).getTime() - new Date(crop.plantedDate).getTime()) / (1000 * 60 * 60 * 24))
                      }));

                    Alert.alert(
                      'Yield Report',
                      `Total Harvests: ${yieldData.length}\n` +
                      `Success Rate: ${((yieldData.length / crops.length) * 100).toFixed(1)}%\n` +
                      `Total Yield: ${yieldData.reduce((total, crop) => total + (crop.harvestedQuantity || 0), 0)}g\n\n` +
                      `Top Performers:\n${yieldData
                        .sort((a, b) => (b.harvestedQuantity || 0) - (a.harvestedQuantity || 0))
                        .slice(0, 3)
                        .map(crop => `${crop.name}: ${crop.harvestedQuantity}g (${crop.growthDays} days)`)
                        .join('\n')}`
                    );
                  }}
                >
                  <Text style={styles.saveButtonText}>Export Report</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Marketing Tools Modal */}
        <Modal
          visible={isMarketingModalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setIsMarketingModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <Text style={styles.modalTitle}>Marketing Tools</Text>

              <ScrollView style={styles.marketingTools}>
                <View style={styles.marketingSection}>
                  <Text style={styles.marketingSectionTitle}>Customer Growth</Text>
                  <View style={styles.marketingStats}>
                    <View style={styles.marketingStatCard}>
                      <Text style={styles.marketingStatNumber}>{customers.length}</Text>
                      <Text style={styles.marketingStatLabel}>Total Customers</Text>
                    </View>
                    <View style={styles.marketingStatCard}>
                      <Text style={styles.marketingStatNumber}>
                        {customers.filter(c => 
                          new Date(c.createdAt).getMonth() === new Date().getMonth()
                        ).length}
                      </Text>
                      <Text style={styles.marketingStatLabel}>New This Month</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.marketingSection}>
                  <Text style={styles.marketingSectionTitle}>Order Performance</Text>
                  <View style={styles.marketingStats}>
                    <View style={styles.marketingStatCard}>
                      <Text style={styles.marketingStatNumber}>
                        {orders.filter(o => 
                          o.status === 'confirmed' || o.status === 'preparing'
                        ).length}
                      </Text>
                      <Text style={styles.marketingStatLabel}>Active Orders</Text>
                    </View>
                    <View style={styles.marketingStatCard}>
                      <Text style={styles.marketingStatNumber}>
                        €{orders
                          .filter(o => new Date(o.orderDate).getMonth() === new Date().getMonth())
                          .reduce((sum, o) => sum + o.totalAmount, 0)
                          .toFixed(2)}
                      </Text>
                      <Text style={styles.marketingStatLabel}>Revenue This Month</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.marketingSection}>
                  <Text style={styles.marketingSectionTitle}>Customer Retention</Text>
                  <View style={styles.marketingStats}>
                    <View style={styles.marketingStatCard}>
                      <Text style={styles.marketingStatNumber}>
                        {(orders.length / customers.length || 0).toFixed(1)}
                      </Text>
                      <Text style={styles.marketingStatLabel}>Orders per Customer</Text>
                    </View>
                    <View style={styles.marketingStatCard}>
                      <Text style={styles.marketingStatNumber}>
                        {formatCurrency(
                          orders.reduce((sum, o) => sum + o.totalAmount, 0) / orders.length || 0
                        )}
                      </Text>
                      <Text style={styles.marketingStatLabel}>Average Order Value</Text>
                    </View>
                  </View>
                </View>
              </ScrollView>

              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.cancelButton]}
                  onPress={() => setIsMarketingModalVisible(false)}
                >
                  <Text style={styles.cancelButtonText}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Customer List Modal */}
        <Modal
          visible={isCustomerListModalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setIsCustomerListModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContent, { maxHeight: '80%' }]}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Customer List</Text>
                <TouchableOpacity 
                  onPress={() => setIsCustomerListModalVisible(false)}
                  style={styles.closeButton}
                >
                  <Ionicons name="close" size={24} color={COLORS.textSecondary} />
                </TouchableOpacity>
              </View>

              <View style={styles.searchContainer}>
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search customers..."
                  placeholderTextColor={COLORS.textTertiary}
                  value={searchQuery}
                  onChangeText={handleSearch}
                />
                <Ionicons name="search" size={20} color={COLORS.textTertiary} style={styles.searchIcon} />
              </View>

              <ScrollView style={styles.modalScrollContent}>
                {customers.length === 0 ? (
                  <View style={styles.emptyState}>
                    <Ionicons name="people-outline" size={48} color={COLORS.textTertiary} />
                    <Text style={styles.emptyStateText}>No customers yet</Text>
                    <Text style={styles.emptyStateSubtext}>Add your first customer to get started</Text>
                  </View>
                ) : searchQuery && filteredCustomers.length === 0 ? (
                  <View style={styles.emptyState}>
                    <Ionicons name="search-outline" size={48} color={COLORS.textTertiary} />
                    <Text style={styles.emptyStateText}>No results found</Text>
                    <Text style={styles.emptyStateSubtext}>Try a different search term</Text>
                  </View>
                ) : (
                  (searchQuery ? filteredCustomers : customers).map((customer) => (
                    <View key={customer.id} style={styles.customerCard}>
                      <View style={styles.customerHeader}>
                        <View>
                          <Text style={styles.customerName}>{customer.name}</Text>
                          <Text style={styles.customerContact}>{customer.phone}</Text>
                          <Text style={styles.customerType}>{customer.type.charAt(0).toUpperCase() + customer.type.slice(1)} • {customer.contactPerson}</Text>
                        </View>
                        <TouchableOpacity
                          style={styles.deleteButton}
                          onPress={() => {
                            Alert.alert(
                              'Delete Customer',
                              `Are you sure you want to delete ${customer.name}? This will also remove all their orders.`,
                              [
                                { text: 'Cancel', style: 'cancel' },
                                {
                                  text: 'Delete',
                                  style: 'destructive',
                                  onPress: () => {
                                    // Remove customer's orders first
                                    const customerOrders = orders.filter(order => order.customerId === customer.id);
                                    setOrders(orders.filter(order => order.customerId !== customer.id));
                                    
                                    // Remove the customer
                                    setCustomers(customers.filter(c => c.id !== customer.id));
                                    
                                    // Add notification
                                    addNotification({
                                      title: 'Customer Deleted',
                                      message: `${customer.name} and their ${customerOrders.length} orders have been removed.`,
                                      type: 'warning',
                                      isRead: false
                                    });
                                  }
                                }
                              ]
                            );
                          }}
                        >
                          <Ionicons name="trash-outline" size={24} color={COLORS.error} />
                        </TouchableOpacity>
                      </View>
                      <View style={styles.customerStats}>
                        <View style={styles.customerStat}>
                          <Text style={styles.customerStatLabel}>Total Orders</Text>
                          <Text style={styles.customerStatValue}>
                            {orders.filter(o => o.customerId === customer.id).length}
                          </Text>
                        </View>
                        <View style={styles.customerStat}>
                          <Text style={styles.customerStatLabel}>Total Spent</Text>
                          <Text style={styles.customerStatValue}>
                            {formatCurrency(orders.filter(o => o.customerId === customer.id).reduce((sum, o) => sum + o.totalAmount, 0))}
                          </Text>
                        </View>
                        <View style={styles.customerStat}>
                          <Text style={styles.customerStatLabel}>Last Order</Text>
                          <Text style={styles.customerStatValue}>
                            {customer.lastOrderDate ? formatDate(customer.lastOrderDate) : 'No orders'}
                          </Text>
                        </View>
                      </View>
                      <Text style={styles.customerAddress}>{customer.address}</Text>
                      {customer.notes && <Text style={styles.customerNotes}>{customer.notes}</Text>}
                    </View>
                  ))
                )}
              </ScrollView>

              <View style={styles.modalFooter}>
                <TouchableOpacity
                  style={[styles.modalButton, styles.primaryButton]}
                  onPress={() => {
                    setIsCustomerListModalVisible(false);
                    setIsAddCustomerModalVisible(true);
                  }}
                >
                  <Text style={styles.modalButtonText}>Add New Customer</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>

        {/* Active Orders Modal */}
        <Modal
          visible={isActiveOrdersModalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setIsActiveOrdersModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContent, { maxHeight: '80%' }]}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Active Orders</Text>
                <TouchableOpacity 
                  onPress={() => setIsActiveOrdersModalVisible(false)}
                  style={styles.closeButton}
                >
                  <Ionicons name="close" size={24} color={COLORS.textSecondary} />
                </TouchableOpacity>
              </View>

              <ScrollView style={styles.modalScrollContent}>
                {orders.filter(order => 
                  ['pending', 'confirmed', 'preparing', 'ready'].includes(order.status)
                ).length === 0 ? (
                  <View style={styles.emptyState}>
                    <Ionicons name="checkmark-circle-outline" size={48} color={COLORS.success} />
                    <Text style={styles.emptyStateText}>No active orders</Text>
                    <Text style={styles.emptyStateSubtext}>All orders are completed or cancelled</Text>
                  </View>
                ) : (
                  orders
                    .filter(order => ['pending', 'confirmed', 'preparing', 'ready'].includes(order.status))
                    .sort((a, b) => {
                      if (!a.deliveryDate || !b.deliveryDate) return 0;
                      return new Date(a.deliveryDate).getTime() - new Date(b.deliveryDate).getTime();
                    })
                    .map((order) => (
                      <View key={order.id} style={styles.activeOrderCard}>
                        <View style={styles.activeOrderHeader}>
                          <View>
                            <Text style={styles.activeOrderCustomer}>{order.customerName}</Text>
                            <Text style={styles.activeOrderStatus}>{order.status.toUpperCase()}</Text>
                          </View>
                          <View style={styles.activeOrderPriority}>
                            <Ionicons 
                              name={order.status === 'ready' ? 'checkmark-circle' : 'time'} 
                              size={20} 
                              color={order.status === 'ready' ? COLORS.success : COLORS.warning} 
                            />
                          </View>
                        </View>
                        
                        <View style={styles.activeOrderDetails}>
                                            <Text style={styles.activeOrderItems}>
                    {order.items.map(item => `${item.cropType} (${item.quantity}g)`).join(', ')}
                  </Text>
                          <Text style={styles.activeOrderTotal}>{formatCurrency(order.totalAmount)}</Text>
                        </View>
                        
                        <View style={styles.activeOrderTimeline}>
                          <View style={styles.timelineItem}>
                            <Text style={styles.timelineLabel}>Order Date:</Text>
                            <Text style={styles.timelineValue}>{formatDate(order.orderDate)}</Text>
                          </View>
                          <View style={styles.timelineItem}>
                            <Text style={styles.timelineLabel}>Delivery Date:</Text>
                            <Text style={styles.timelineValue}>{order.deliveryDate ? formatDate(order.deliveryDate) : 'TBD'}</Text>
                          </View>
                          <View style={styles.timelineItem}>
                            <Text style={styles.timelineLabel}>Days Until Delivery:</Text>
                            <Text style={styles.timelineValue}>
                              {order.deliveryDate ? 
                                Math.ceil((new Date(order.deliveryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)) : 
                                'TBD'
                              } days
                            </Text>
                          </View>
                        </View>

                        <View style={styles.activeOrderActions}>
                          <TouchableOpacity 
                            style={[styles.actionButton, styles.secondaryButton]}
                            onPress={() => {
                              // Update order status logic here
                              setIsActiveOrdersModalVisible(false);
                            }}
                          >
                            <Text style={styles.actionButtonText}>Update Status</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    ))
                )}
              </ScrollView>
            </View>
          </View>
        </Modal>

        {/* Order Analytics Modal */}
        <Modal
          visible={isOrderAnalyticsModalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setIsOrderAnalyticsModalVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={[styles.modalContent, { maxHeight: '80%' }]}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Order Analytics</Text>
                <TouchableOpacity 
                  onPress={() => setIsOrderAnalyticsModalVisible(false)}
                  style={styles.closeButton}
                >
                  <Ionicons name="close" size={24} color={COLORS.textSecondary} />
                </TouchableOpacity>
              </View>

              <ScrollView style={styles.modalScrollContent}>
                {/* Order Status Breakdown */}
                <View style={styles.analyticsSection}>
                  <Text style={styles.analyticsSectionTitle}>Order Status Breakdown</Text>
                  <View style={styles.statusBreakdown}>
                    {['pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'].map(status => {
                      const count = orders.filter(o => o.status === status).length;
                      const percentage = orders.length > 0 ? (count / orders.length * 100).toFixed(1) : '0';
                      return (
                        <View key={status} style={styles.statusItem}>
                          <View style={styles.statusHeader}>
                            <Text style={styles.statusName}>{status.charAt(0).toUpperCase() + status.slice(1)}</Text>
                            <Text style={styles.statusCount}>{count}</Text>
                          </View>
                          <View style={styles.statusBar}>
                            <View 
                              style={[
                                styles.statusBarFill, 
                                { 
                                  width: `${percentage}%` as any,
                                  backgroundColor: status === 'delivered' ? COLORS.success : 
                                               status === 'cancelled' ? COLORS.error :
                                               status === 'ready' ? COLORS.warning :
                                               COLORS.primary
                                }
                              ]} 
                            />
                          </View>
                          <Text style={styles.statusPercentage}>{percentage}%</Text>
                        </View>
                      );
                    })}
                  </View>
                </View>

                {/* Monthly Revenue Trend */}
                <View style={styles.analyticsSection}>
                  <Text style={styles.analyticsSectionTitle}>Monthly Revenue Trend</Text>
                  <View style={styles.monthlyRevenue}>
                    {Array.from({ length: 6 }, (_, i) => {
                      const date = new Date();
                      date.setMonth(date.getMonth() - i);
                      const monthName = date.toLocaleDateString('en-US', { month: 'short' });
                      const monthOrders = orders.filter(o => 
                        new Date(o.orderDate).getMonth() === date.getMonth() &&
                        new Date(o.orderDate).getFullYear() === date.getFullYear()
                      );
                      const revenue = monthOrders.reduce((sum, o) => sum + o.totalAmount, 0);
                      return (
                        <View key={i} style={styles.monthlyItem}>
                          <Text style={styles.monthName}>{monthName}</Text>
                          <Text style={styles.monthRevenue}>{formatCurrency(revenue)}</Text>
                          <Text style={styles.monthOrders}>{monthOrders.length} orders</Text>
                        </View>
                      );
                    }).reverse()}
                  </View>
                </View>

                {/* Top Customers */}
                <View style={styles.analyticsSection}>
                  <Text style={styles.analyticsSectionTitle}>Top Customers by Revenue</Text>
                  {customers
                    .map(customer => ({
                      ...customer,
                      revenue: orders
                        .filter(o => o.customerId === customer.id)
                        .reduce((sum, o) => sum + o.totalAmount, 0)
                    }))
                    .sort((a, b) => b.revenue - a.revenue)
                    .slice(0, 5)
                    .map((customer, index) => (
                      <View key={customer.id} style={styles.topCustomer}>
                        <View style={styles.customerRank}>
                          <Text style={styles.rankNumber}>#{index + 1}</Text>
                        </View>
                        <View style={styles.customerInfo}>
                          <Text style={styles.customerName}>{customer.name}</Text>
                          <Text style={styles.customerContact}>{customer.phone}</Text>
                          <Text style={styles.customerType}>{customer.type.charAt(0).toUpperCase() + customer.type.slice(1)}</Text>
                        </View>
                        <View style={styles.customerStats}>
                          <Text style={styles.customerRevenue}>{formatCurrency(customer.revenue)}</Text>
                          <Text style={styles.customerOrders}>
                            {orders.filter(o => o.customerId === customer.id).length} orders
                          </Text>
                        </View>
                      </View>
                    ))}
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  refreshButton: {
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: `${COLORS.primary}10`,
  },
  statCardHighlight: {
    borderColor: COLORS.primary,
    borderWidth: 2,
  },
  statIconContainer: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: COLORS.gray100,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  statTrend: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textTertiary,
    marginTop: SPACING.xs,
  },
  listHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  searchContainer: {
    flex: 1,
    marginLeft: SPACING.md,
    position: 'relative',
  },
  searchInput: {
    backgroundColor: COLORS.gray100,
    borderRadius: BORDER_RADIUS.full,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.xl,
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textPrimary,
  },
  searchIcon: {
    position: 'absolute',
    left: SPACING.sm,
    top: '50%',
    transform: [{ translateY: -10 }],
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: SPACING.xl * 2,
    backgroundColor: COLORS.gray100,
    borderRadius: BORDER_RADIUS.lg,
    marginVertical: SPACING.lg,
  },
  emptyStateText: {
    fontSize: TYPOGRAPHY.h5.fontSize,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
    marginTop: SPACING.md,
  },
  emptyStateSubtext: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textTertiary,
    marginTop: SPACING.xs,
    textAlign: 'center',
  },
  customerList: {
    maxHeight: 400,
    flex: 1,
  },
  customerListContent: {
    paddingBottom: SPACING.lg,
  },
  customerCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    ...SHADOWS.md,
    transform: [{ scale: 1 }],
  },
  customerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  customerName: {
    fontSize: TYPOGRAPHY.h5.fontSize,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  customerContact: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  customerType: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textTertiary,
    marginTop: SPACING.xs,
  },
  deleteButton: {
    padding: SPACING.sm,
  },
  customerStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: COLORS.gray100,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  customerStat: {
    alignItems: 'center',
    flex: 1,
  },
  customerStatLabel: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  customerStatValue: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '600',
    color: COLORS.primary,
  },
  customerAddress: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  customerNotes: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textTertiary,
    fontStyle: 'italic',
  },
  toolCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    ...SHADOWS.md,
  },
  toolHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  toolIconContainer: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  toolTitle: {
    fontSize: TYPOGRAPHY.h5.fontSize,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    flex: 1,
  },
  toolDescription: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
    lineHeight: 20,
  },
  toolFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  toolActionText: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    gap: SPACING.md,
  },
  quickActionButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: SPACING.lg,
    paddingHorizontal: SPACING.xl,
    borderRadius: BORDER_RADIUS.lg,
    alignItems: 'center',
    flex: 1,
  },
  quickActionText: {
    color: COLORS.textInverse,
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '600',
  },
  quickActionSubtext: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textInverse,
    marginTop: SPACING.xs,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    margin: SPACING.lg,
    width: '90%',
    maxWidth: 400,
    maxHeight: '90%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  closeButton: {
    padding: SPACING.xs,
  },
  modalFooter: {
    marginTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray200,
    paddingTop: SPACING.md,
  },
  modalButtonText: {
    color: COLORS.textInverse,
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '600',
  },
  analyticsSection: {
    marginBottom: SPACING.lg,
    padding: SPACING.md,
    backgroundColor: COLORS.gray50,
    borderRadius: BORDER_RADIUS.md,
  },
  analyticsSectionTitle: {
    fontSize: TYPOGRAPHY.h5.fontSize,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  statusBreakdown: {
    gap: SPACING.sm,
  },
  statusItem: {
    backgroundColor: COLORS.surface,
    padding: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  statusName: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  statusCount: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  statusBar: {
    height: 8,
    backgroundColor: COLORS.gray200,
    borderRadius: 4,
    marginBottom: SPACING.xs,
  },
  statusBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  statusPercentage: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textTertiary,
    textAlign: 'right',
  },
  monthlyRevenue: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  monthlyItem: {
    flex: 1,
    minWidth: 80,
    alignItems: 'center',
    padding: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.sm,
  },
  monthName: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    fontWeight: '500',
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },
  monthRevenue: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  monthOrders: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textTertiary,
  },
  topCustomer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.sm,
    marginBottom: SPACING.xs,
  },
  customerRank: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  rankNumber: {
    color: COLORS.textInverse,
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '600',
  },
  customerInfo: {
    flex: 1,
  },

  customerRevenue: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '600',
    color: COLORS.success,
    marginBottom: SPACING.xs,
  },
  customerOrders: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textTertiary,
  },
  activeOrderCard: {
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginBottom: SPACING.md,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  activeOrderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  activeOrderCustomer: {
    fontSize: TYPOGRAPHY.h5.fontSize,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  activeOrderStatus: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    fontWeight: '500',
    color: COLORS.primary,
    marginTop: SPACING.xs,
  },
  activeOrderPriority: {
    padding: SPACING.xs,
  },
  activeOrderDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  activeOrderItems: {
    flex: 1,
    fontSize: TYPOGRAPHY.body.fontSize,
    color: COLORS.textSecondary,
  },
  activeOrderTotal: {
    fontSize: TYPOGRAPHY.h5.fontSize,
    fontWeight: '600',
    color: COLORS.success,
  },
  activeOrderTimeline: {
    marginBottom: SPACING.md,
  },
  timelineItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  timelineLabel: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textTertiary,
  },
  timelineValue: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },
  activeOrderActions: {
    alignItems: 'flex-end',
  },
  modalScrollContent: {
    flexGrow: 1,
  },
  modalTitle: {
    fontSize: TYPOGRAPHY.h4.fontSize,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  modalTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
  },
  revenueGrid: {
    flexDirection: 'row',
    gap: SPACING.md,
  },
  revenueCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    ...SHADOWS.sm,
  },
  revenueIconContainer: {
    width: 48,
    height: 48,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: `${COLORS.success}20`,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  revenueLabel: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
    textAlign: 'center',
  },
  revenueAmount: {
    fontSize: TYPOGRAPHY.h4.fontSize,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  revenueTrendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  revenueTrend: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textTertiary,
  },
  insightsGrid: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  insightCard: {
    flex: 1,
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    ...SHADOWS.sm,
  },
  insightIconContainer: {
    width: 40,
    height: 40,
    borderRadius: BORDER_RADIUS.full,
    backgroundColor: `${COLORS.primary}20`,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  insightNumber: {
    fontSize: TYPOGRAPHY.h5.fontSize,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  insightLabel: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  metricsList: {
    gap: SPACING.md,
  },
  metricItem: {
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    ...SHADOWS.sm,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  metricLabel: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },
  metricValue: {
    fontSize: TYPOGRAPHY.h5.fontSize,
    fontWeight: '600',
    color: COLORS.success,
  },
  metricBar: {
    height: 8,
    backgroundColor: COLORS.gray200,
    borderRadius: 4,
  },
  metricBarFill: {
    height: '100%',
    backgroundColor: COLORS.success,
    borderRadius: 4,
  },
  activityList: {
    gap: SPACING.sm,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    ...SHADOWS.sm,
  },
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: `${COLORS.primary}20`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.sm,
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '500',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  activitySubtext: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textSecondary,
  },
  activityStatus: {
    marginLeft: SPACING.sm,
  },
  statusBadge: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    fontWeight: '600',
    color: COLORS.textInverse,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.full,
    textAlign: 'center',
  },
  typeSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  typeOption: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.gray300,
    backgroundColor: COLORS.surface,
  },
  typeOptionSelected: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  typeOptionText: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  typeOptionTextSelected: {
    color: COLORS.textInverse,
    fontWeight: '600',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: SPACING.md,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: COLORS.gray100,
    borderWidth: 1,
    borderColor: COLORS.gray300,
    marginRight: SPACING.xs,
  },
  cancelButtonText: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  saveButton: {
    backgroundColor: COLORS.primary,
    marginLeft: SPACING.xs,
  },
  saveButtonText: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    fontWeight: '600',
    color: COLORS.textInverse,
  },
  taskStatusCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.gray200,
  },
  taskStatusTitle: {
    fontSize: TYPOGRAPHY.h5.fontSize,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  taskStatusRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  taskStatusText: {
    fontSize: TYPOGRAPHY.body.fontSize,
    color: COLORS.textSecondary,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    marginBottom: SPACING.md,
  },
  statCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    margin: SPACING.xs,
    alignItems: 'center',
    flex: 1,
    minWidth: '45%', // Adjust as needed for 2 columns
    ...SHADOWS.sm,
  },
  statNumber: {
    fontSize: TYPOGRAPHY.h3.fontSize,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  statLabel: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: SPACING.md,
  },
  actionButton: {
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: BORDER_RADIUS.md,
    alignItems: 'center',
    flex: 1,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
    marginRight: SPACING.xs,
  },
  secondaryButton: {
    backgroundColor: COLORS.secondary,
    marginLeft: SPACING.xs,
  },
  actionButtonText: {
    color: COLORS.textInverse,
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '600',
  },
  ordersSection: {
    marginTop: SPACING.md,
  },
  subsectionTitle: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  orderCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    ...SHADOWS.sm,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  orderCustomerName: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  orderStatus: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.primary,
    fontWeight: '600',
  },
  orderDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  orderItems: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
    flex: 1,
  },
  orderTotal: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  orderDates: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.xs,
  },
  orderDate: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textSecondary,
  },
  deliveryDate: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textSecondary,
  },
  customerSelector: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.sm,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.gray200,
  },
  customerOption: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    marginBottom: SPACING.xs,
  },
  customerOptionText: {
    fontSize: TYPOGRAPHY.body.fontSize,
    color: COLORS.textPrimary,
  },
  customerOptionSelected: {
    backgroundColor: `${COLORS.primary}20`,
    borderColor: COLORS.primary,
    borderWidth: 1,
  },
  customerOptionSelectedText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  orderItemForm: {
    marginBottom: SPACING.sm,
  },
  orderItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  orderItemInput: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.sm,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    marginRight: SPACING.sm,
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.gray200,
  },
  removeItemButton: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    backgroundColor: COLORS.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeItemText: {
    color: COLORS.textInverse,
    fontSize: 20,
  },
  addItemButton: {
    backgroundColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.md,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    alignItems: 'center',
    marginTop: SPACING.sm,
  },
  addItemText: {
    color: COLORS.textInverse,
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: '600',
  },
  orderSelector: {
    maxHeight: 200,
    marginBottom: SPACING.md,
  },
  orderOption: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: BORDER_RADIUS.sm,
    marginBottom: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.gray200,
  },
  orderOptionSelected: {
    backgroundColor: `${COLORS.primary}20`,
    borderColor: COLORS.primary,
  },
  orderOptionText: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textPrimary,
  },
  orderOptionSelectedText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  // Yield Tracker Styles
  yieldStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: SPACING.md,
  },
  yieldStatCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    alignItems: 'center',
    flex: 1,
    margin: SPACING.xs,
    ...SHADOWS.sm,
  },
  yieldStatNumber: {
    fontSize: TYPOGRAPHY.h3.fontSize,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  yieldStatLabel: {
    fontSize: TYPOGRAPHY.bodySmall.fontSize,
    color: COLORS.textSecondary,
  },
  yieldList: {
    maxHeight: 300,
  },
  yieldItem: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.gray200,
  },
  yieldItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  yieldItemName: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
  },
  yieldItemQuantity: {
    fontSize: TYPOGRAPHY.body.fontSize,
    color: COLORS.primary,
    fontWeight: '600',
  },
  yieldItemDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  yieldItemDate: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textSecondary,
  },
  yieldItemGrowth: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textSecondary,
  },
  // Marketing Tools Styles
  marketingTools: {
    maxHeight: 400,
  },
  marketingSection: {
    marginBottom: SPACING.lg,
  },
  marketingSectionTitle: {
    fontSize: TYPOGRAPHY.h5.fontSize,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },
  marketingStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    gap: SPACING.sm,
  },
  marketingStatCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    alignItems: 'center',
    flex: 1,
    minWidth: '45%',
    ...SHADOWS.sm,
  },
  marketingStatNumber: {
    fontSize: TYPOGRAPHY.h4.fontSize,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  marketingStatLabel: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },

  analyticsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    gap: SPACING.sm,
  },
  analyticsCard: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    alignItems: 'center',
    flex: 1,
    minWidth: '30%',
    ...SHADOWS.sm,
  },
  analyticsNumber: {
    fontSize: TYPOGRAPHY.h4.fontSize,
    fontWeight: 'bold',
    color: COLORS.primary,
    marginBottom: SPACING.xs,
  },
  analyticsLabel: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  productList: {
    maxHeight: 200,
  },
  productItem: {
    backgroundColor: COLORS.card,
    borderRadius: BORDER_RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.gray200,
  },
  productName: {
    fontSize: TYPOGRAPHY.body.fontSize,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  productStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  productStat: {
    fontSize: TYPOGRAPHY.caption.fontSize,
    color: COLORS.textSecondary,
  },

  // Debug Styles
  debugSection: {
    backgroundColor: COLORS.gray100,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    marginTop: SPACING.md,
  },
  debugTitle: {
    ...TYPOGRAPHY.body,
    fontWeight: 'bold',
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  debugText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    marginBottom: SPACING.xs,
  },

  // Removed duplicate emptyState styles as they were defined earlier
});
