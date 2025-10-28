import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function JHAScreen() {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  const jhaTemplates = [
    {
      id: 1,
      title: 'Construction Work',
      description: 'General construction activities including excavation, building, and demolition',
      hazards: ['Falls from height', 'Struck by objects', 'Electrical hazards', 'Confined spaces'],
      steps: ['Site preparation', 'Material handling', 'Construction work', 'Cleanup'],
    },
    {
      id: 2,
      title: 'Electrical Work',
      description: 'Electrical installation, maintenance, and repair activities',
      hazards: ['Electrical shock', 'Arc flash', 'Fire hazards', 'Confined spaces'],
      steps: ['Lockout/Tagout', 'Equipment inspection', 'Electrical work', 'Testing'],
    },
    {
      id: 3,
      title: 'Confined Space Entry',
      description: 'Work activities in confined spaces such as tanks, vessels, and tunnels',
      hazards: ['Oxygen deficiency', 'Toxic gases', 'Engulfment', 'Entrapment'],
      steps: ['Atmosphere testing', 'Entry permit', 'Work execution', 'Exit procedures'],
    },
    {
      id: 4,
      title: 'Hot Work',
      description: 'Welding, cutting, and other activities that produce heat or sparks',
      hazards: ['Fire hazards', 'Burns', 'Fume exposure', 'Eye injuries'],
      steps: ['Fire watch setup', 'Equipment preparation', 'Hot work execution', 'Cooling period'],
    },
  ];

  const recentJHA = [
    {
      id: 1,
      title: 'Building Maintenance - Floor 3',
      date: '2024-01-15',
      status: 'In Progress',
      riskLevel: 'Medium',
    },
    {
      id: 2,
      title: 'Electrical Panel Upgrade',
      date: '2024-01-14',
      status: 'Completed',
      riskLevel: 'High',
    },
    {
      id: 3,
      title: 'Roof Inspection',
      date: '2024-01-13',
      status: 'Pending Review',
      riskLevel: 'Low',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return '#F39C12';
      case 'Completed': return '#27AE60';
      case 'Pending Review': return '#3498DB';
      default: return '#7f8c8d';
    }
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'High': return '#E74C3C';
      case 'Medium': return '#F39C12';
      case 'Low': return '#27AE60';
      default: return '#7f8c8d';
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.title}>Job Hazard Analysis</ThemedText>
        <ThemedText style={styles.subtitle}>Create and manage safety assessments</ThemedText>
      </View>

      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>Quick Actions</ThemedText>
        <View style={styles.actionsContainer}>
          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => setIsCreatingNew(true)}
          >
            <IconSymbol name="plus.circle.fill" size={24} color="#27AE60" />
            <ThemedText style={styles.actionText}>Create New JHA</ThemedText>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <IconSymbol name="doc.text.fill" size={24} color="#3498DB" />
            <ThemedText style={styles.actionText}>View Templates</ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>Recent JHA</ThemedText>
        {recentJHA.map((jha) => (
          <TouchableOpacity key={jha.id} style={styles.jhaCard}>
            <View style={styles.jhaHeader}>
              <ThemedText style={styles.jhaTitle}>{jha.title}</ThemedText>
              <ThemedText style={styles.jhaDate}>{jha.date}</ThemedText>
            </View>
            <View style={styles.jhaFooter}>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(jha.status) }]}>
                <ThemedText style={styles.badgeText}>{jha.status}</ThemedText>
              </View>
              <View style={[styles.riskBadge, { backgroundColor: getRiskColor(jha.riskLevel) }]}>
                <ThemedText style={styles.badgeText}>{jha.riskLevel} Risk</ThemedText>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ThemedView>

      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>JHA Templates</ThemedText>
        {jhaTemplates.map((template) => (
          <TouchableOpacity 
            key={template.id} 
            style={[
              styles.templateCard,
              selectedTemplate === template.id.toString() && styles.templateCardSelected
            ]}
            onPress={() => setSelectedTemplate(
              selectedTemplate === template.id.toString() ? null : template.id.toString()
            )}
          >
            <View style={styles.templateHeader}>
              <ThemedText style={styles.templateTitle}>{template.title}</ThemedText>
              <IconSymbol 
                name={selectedTemplate === template.id.toString() ? "chevron.up" : "chevron.down"} 
                size={20} 
                color="#7f8c8d" 
              />
            </View>
            <ThemedText style={styles.templateDescription}>{template.description}</ThemedText>
            
            {selectedTemplate === template.id.toString() && (
              <View style={styles.templateDetails}>
                <View style={styles.detailsSection}>
                  <ThemedText style={styles.detailsTitle}>Potential Hazards:</ThemedText>
                  {template.hazards.map((hazard, index) => (
                    <View key={index} style={styles.hazardItem}>
                      <IconSymbol name="exclamationmark.triangle.fill" size={16} color="#E74C3C" />
                      <ThemedText style={styles.hazardText}>{hazard}</ThemedText>
                    </View>
                  ))}
                </View>
                
                <View style={styles.detailsSection}>
                  <ThemedText style={styles.detailsTitle}>Work Steps:</ThemedText>
                  {template.steps.map((step, index) => (
                    <View key={index} style={styles.stepItem}>
                      <ThemedText style={styles.stepNumber}>{index + 1}</ThemedText>
                      <ThemedText style={styles.stepText}>{step}</ThemedText>
                    </View>
                  ))}
                </View>
                
                <TouchableOpacity style={styles.useTemplateButton}>
                  <IconSymbol name="checkmark.circle.fill" size={20} color="white" />
                  <ThemedText style={styles.useTemplateText}>Use This Template</ThemedText>
                </TouchableOpacity>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </ThemedView>

      {isCreatingNew && (
        <ThemedView style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>Create New JHA</ThemedText>
          <View style={styles.formContainer}>
            <View style={styles.inputContainer}>
              <ThemedText style={styles.inputLabel}>Job Title</ThemedText>
              <TextInput
                style={styles.textInput}
                placeholder="Enter job title..."
                placeholderTextColor="#7f8c8d"
              />
            </View>
            
            <View style={styles.inputContainer}>
              <ThemedText style={styles.inputLabel}>Location</ThemedText>
              <TextInput
                style={styles.textInput}
                placeholder="Enter location..."
                placeholderTextColor="#7f8c8d"
              />
            </View>
            
            <View style={styles.inputContainer}>
              <ThemedText style={styles.inputLabel}>Description</ThemedText>
              <TextInput
                style={[styles.textInput, styles.textArea]}
                placeholder="Describe the work to be performed..."
                placeholderTextColor="#7f8c8d"
                multiline
                numberOfLines={4}
              />
            </View>
            
            <View style={styles.formButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setIsCreatingNew(false)}>
                <ThemedText style={styles.cancelButtonText}>Cancel</ThemedText>
              </TouchableOpacity>
              <TouchableOpacity style={styles.createButton}>
                <ThemedText style={styles.createButtonText}>Create JHA</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </ThemedView>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  section: {
    margin: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 16,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8f9fa',
    paddingVertical: 16,
    marginHorizontal: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  actionText: {
    marginLeft: 8,
    fontSize: 14,
    fontWeight: '500',
    color: '#2c3e50',
  },
  jhaCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  jhaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  jhaTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
  },
  jhaDate: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  jhaFooter: {
    flexDirection: 'row',
    gap: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  riskBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  templateCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  templateCardSelected: {
    borderColor: '#FF6B35',
    backgroundColor: '#fff5f2',
  },
  templateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  templateTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
  },
  templateDescription: {
    fontSize: 14,
    color: '#7f8c8d',
    marginTop: 4,
  },
  templateDetails: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef',
  },
  detailsSection: {
    marginBottom: 16,
  },
  detailsTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  hazardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  hazardText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#2c3e50',
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  stepNumber: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FF6B35',
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 20,
    marginRight: 8,
  },
  stepText: {
    fontSize: 14,
    color: '#2c3e50',
  },
  useTemplateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF6B35',
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  useTemplateText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  formContainer: {
    marginTop: 16,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    color: '#2c3e50',
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  formButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingVertical: 12,
    borderRadius: 8,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e9ecef',
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#7f8c8d',
    fontSize: 16,
    fontWeight: 'bold',
  },
  createButton: {
    flex: 1,
    backgroundColor: '#27AE60',
    paddingVertical: 12,
    borderRadius: 8,
    marginLeft: 8,
    alignItems: 'center',
  },
  createButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
