import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  Image,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

export default function AIAssistantScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [userQuestion, setUserQuestion] = useState('');
  const [aiResponse, setAiResponse] = useState('');

  const businessCategories = [
    {
      id: 'marketing',
      title: 'Marketing & Sales',
      icon: '📈',
      description: 'Grow your customer base and increase sales',
      questions: [
        'How can I market my microgreens to restaurants?',
        'What pricing strategy should I use?',
        'How do I build customer relationships?',
        'What social media content works best?'
      ]
    },
    {
      id: 'operations',
      title: 'Operations & Efficiency',
      icon: '⚙️',
      description: 'Optimize your growing process and workflow',
      questions: [
        'How can I increase my yield per tray?',
        'What\'s the most efficient growing schedule?',
        'How do I reduce waste and costs?',
        'What equipment do I really need?'
      ]
    },
    {
      id: 'quality',
      title: 'Quality & Consistency',
      icon: '🌟',
      description: 'Maintain high standards and product quality',
      questions: [
        'How do I ensure consistent germination rates?',
        'What causes yellowing leaves?',
        'How do I prevent mold and disease?',
        'What\'s the best harvest timing?'
      ]
    },
    {
      id: 'expansion',
      title: 'Business Growth',
      icon: '🚀',
      description: 'Scale your business and explore new opportunities',
      questions: [
        'When should I expand to more trays?',
        'How do I hire and train employees?',
        'What new varieties should I try?',
        'How do I diversify my product line?'
      ]
    }
  ];

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setAiResponse('');
  };

  const handleQuestionSelect = (question: string) => {
    setUserQuestion(question);
    generateAIResponse(question, selectedCategory);
  };

  const generateAIResponse = (question: string, category: string) => {
    // Simulate AI response generation
    const responses = {
      marketing: {
        'How can I market my microgreens to restaurants?': 
          'Start by creating a professional sample box with your best varieties. Research local restaurants that focus on farm-to-table or healthy cuisine. Offer a trial period with competitive pricing. Highlight your growing methods, freshness, and local sourcing. Consider offering delivery services and flexible ordering schedules.',
        'What pricing strategy should I use?':
          'Research local market prices and competitor pricing. Consider a tiered pricing structure: premium varieties at higher prices, bulk discounts for larger orders. Factor in your costs (seeds, soil, labor, delivery) plus a 30-40% profit margin. Start competitive and adjust based on demand.',
        'How do I build customer relationships?':
          'Provide consistent quality and reliable delivery. Communicate regularly about new varieties and growing updates. Offer personalized service and be responsive to special requests. Consider a loyalty program or referral incentives. Share your story and passion for growing.',
        'What social media content works best?':
          'Share behind-the-scenes growing photos, harvest videos, and educational content about microgreens. Post customer testimonials and recipe ideas. Show your growing process and highlight the freshness of your product. Engage with local food communities and chefs.'
      },
      operations: {
        'How can I increase my yield per tray?':
          'Optimize seed density based on variety requirements. Ensure consistent moisture and temperature. Use high-quality seeds and soil. Implement proper spacing and avoid overcrowding. Monitor and adjust growing conditions regularly.',
        'What\'s the most efficient growing schedule?':
          'Create a staggered planting schedule to ensure continuous harvests. Plan for 7-14 day growing cycles depending on variety. Coordinate planting with customer demand. Use a calendar system to track all stages of growth.',
        'How do I reduce waste and costs?':
          'Start with smaller batches until you understand demand. Use seed viability tests before planting. Implement proper storage and handling procedures. Consider composting waste for soil improvement. Negotiate bulk pricing for supplies.',
        'What equipment do I really need?':
          'Essential: grow lights, trays, soil, seeds, watering system. Nice to have: humidity/temperature monitors, automated watering, shelving units. Start simple and add equipment as you scale. Focus on quality over quantity initially.'
      },
      quality: {
        'How do I ensure consistent germination rates?':
          'Use fresh, high-quality seeds from reputable suppliers. Maintain consistent soil moisture and temperature during germination. Avoid overwatering or underwatering. Use proper seed density and ensure good seed-to-soil contact.',
        'What causes yellowing leaves?':
          'Yellowing can indicate nutrient deficiency, overwatering, or insufficient light. Check your soil pH and nutrient levels. Ensure proper drainage and avoid waterlogged soil. Provide adequate light intensity and duration.',
        'How do I prevent mold and disease?':
          'Maintain proper air circulation and humidity levels. Avoid overcrowding plants. Use clean, sterile growing media. Monitor for early signs of disease and remove affected plants immediately. Practice good hygiene in your growing area.',
        'What\'s the best harvest timing?':
          'Harvest when first true leaves appear, typically 7-14 days after planting. Harvest in the morning when plants are most hydrated. Use clean, sharp scissors and handle gently. Harvest just before delivery for maximum freshness.'
      },
      expansion: {
        'When should I expand to more trays?':
          'Expand when you have consistent demand that exceeds your current capacity. Ensure your current operation is profitable and efficient. Have reliable customers and suppliers in place. Consider seasonal demand variations.',
        'How do I hire and train employees?':
          'Start with part-time help during peak periods. Look for people with gardening or food service experience. Provide comprehensive training on growing procedures and quality standards. Create clear job descriptions and expectations.',
        'What new varieties should I try?':
          'Start with popular varieties like sunflower, pea shoots, and radish. Research local market demand and restaurant preferences. Consider seasonal varieties and specialty options. Test small batches before full production.',
        'How do I diversify my product line?':
          'Consider value-added products like microgreen mixes, sprouted seeds, or growing kits. Explore different growing methods (soil vs. hydroponic). Offer seasonal specialties and limited editions. Partner with local businesses for unique products.'
      }
    };

    const categoryResponses = responses[category as keyof typeof responses];
    const response = categoryResponses[question as keyof typeof categoryResponses] || 
      'I\'m here to help with your microgreens business! Please ask a specific question about ' + category + '.';
    
    setAiResponse(response);
  };

  const handleCustomQuestion = () => {
    if (!userQuestion.trim()) {
      Alert.alert('Error', 'Please enter your question');
      return;
    }
    if (!selectedCategory) {
      Alert.alert('Error', 'Please select a business category first');
      return;
    }
    generateAIResponse(userQuestion, selectedCategory);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>AI Business Assistant</Text>
        <Text style={styles.subtitle}>Get expert advice for your microgreens business</Text>
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Business Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Choose Your Business Focus</Text>
          <View style={styles.categoriesGrid}>
            {businessCategories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryCard,
                  selectedCategory === category.id && styles.categoryCardActive
                ]}
                onPress={() => handleCategorySelect(category.id)}
              >
                <Text style={styles.categoryIcon}>{category.icon}</Text>
                <Text style={styles.categoryTitle}>{category.title}</Text>
                <Text style={styles.categoryDescription}>{category.description}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Quick Questions */}
        {selectedCategory && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quick Questions</Text>
            <View style={styles.questionsList}>
              {businessCategories
                .find(cat => cat.id === selectedCategory)
                ?.questions.map((question, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.questionItem}
                    onPress={() => handleQuestionSelect(question)}
                  >
                    <Text style={styles.questionText}>{question}</Text>
                  </TouchableOpacity>
                ))}
            </View>
          </View>
        )}

        {/* Custom Question Input */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ask Your Own Question</Text>
          <TextInput
            style={styles.questionInput}
            placeholder="Type your business question here..."
            value={userQuestion}
            onChangeText={setUserQuestion}
            multiline
            numberOfLines={3}
            placeholderTextColor="#666"
          />
          <TouchableOpacity
            style={styles.askButton}
            onPress={handleCustomQuestion}
          >
            <Text style={styles.askButtonText}>Ask AI Assistant</Text>
          </TouchableOpacity>
        </View>

        {/* AI Response */}
        {aiResponse && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>AI Response</Text>
            <View style={styles.responseCard}>
              <Text style={styles.responseText}>{aiResponse}</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    paddingHorizontal: 20,
    marginBottom: 20,
    paddingTop: 60,
    backgroundColor: 'rgba(26, 26, 26, 0.9)',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#cccccc',
    marginBottom: 16,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  section: {
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 16,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  categoryCard: {
    width: (width - 60) / 2,
    backgroundColor: '#333333',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  categoryCardActive: {
    borderColor: '#4CAF50',
    backgroundColor: '#2a2a2a',
  },
  categoryIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 8,
    textAlign: 'center',
  },
  categoryDescription: {
    fontSize: 12,
    color: '#cccccc',
    textAlign: 'center',
    lineHeight: 16,
  },
  questionsList: {
    gap: 12,
  },
  questionItem: {
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#555555',
  },
  questionText: {
    fontSize: 14,
    color: '#ffffff',
    lineHeight: 20,
  },
  questionInput: {
    backgroundColor: '#333333',
    borderRadius: 12,
    padding: 16,
    color: '#ffffff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#555555',
    marginBottom: 16,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  askButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  askButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  responseCard: {
    backgroundColor: '#333333',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#555555',
  },
  responseText: {
    fontSize: 14,
    color: '#ffffff',
    lineHeight: 22,
  },
});
