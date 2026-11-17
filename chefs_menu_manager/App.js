import React, { useMemo, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

const COURSES = ['Starter', 'Main Course', 'Dessert'];
const EMPTY_FORM = {
  dishName: '',
  description: '',
  course: 'Main Course',
  price: ''
};

function formatPrice(value) {
  return `R${Number(value).toFixed(2)}`;
}

export default function App() {
  const [menuItems, setMenuItems] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('All');
  const [errors, setErrors] = useState({});

  const filteredItems = useMemo(() => {
    const search = searchText.trim().toLowerCase();

    return menuItems.filter(item => {
      const matchesName = item.dishName.toLowerCase().includes(search);
      const matchesCourse =
        selectedCourse === 'All' || item.course === selectedCourse;

      return matchesName && matchesCourse;
    });
  }, [menuItems, searchText, selectedCourse]);

  const statistics = useMemo(() => {
    const total = menuItems.length;
    const totalPrice = menuItems.reduce(
      (sum, item) => sum + Number(item.price),
      0
    );

    return {
      total,
      average: total > 0 ? totalPrice / total : 0,
      courses: COURSES.map(course => ({
        name: course,
        count: menuItems.filter(item => item.course === course).length
      }))
    };
  }, [menuItems]);

  function updateForm(field, value) {
    setForm(current => ({ ...current, [field]: value }));
    setErrors(current => ({ ...current, [field]: '' }));
  }

  function validateForm() {
    const nextErrors = {};

    if (!form.dishName.trim()) {
      nextErrors.dishName = 'Enter the dish name.';
    }

    if (!form.description.trim()) {
      nextErrors.description = 'Enter a description.';
    }

    if (!form.price.trim()) {
      nextErrors.price = 'Enter the price.';
    } else {
      const numericPrice = Number(form.price.replace(',', '.'));
      if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
        nextErrors.price = 'Price must be a number greater than R0.';
      } else if (numericPrice > 1000000) {
        nextErrors.price = 'Please enter a realistic price.';
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function resetForm() {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setErrors({});
  }

  function saveMenuItem() {
    if (!validateForm()) {
      Alert.alert('Check your details', 'Please correct the highlighted fields.');
      return;
    }

    const cleanedPrice = Number(form.price.replace(',', '.')).toFixed(2);

    if (editingId) {
      setMenuItems(items =>
        items.map(item =>
          item.id === editingId
            ? {
                ...item,
                dishName: form.dishName.trim(),
                description: form.description.trim(),
                course: form.course,
                price: cleanedPrice
              }
            : item
        )
      );
      Alert.alert('Changes saved', `${form.dishName.trim()} was updated.`);
    } else {
      const newItem = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        dishName: form.dishName.trim(),
        description: form.description.trim(),
        course: form.course,
        price: cleanedPrice
      };

      setMenuItems(items => [newItem, ...items]);
      Alert.alert('Item added', `${newItem.dishName} was added to the menu.`);
    }

    resetForm();
  }

  function startEditing(item) {
    setForm({
      dishName: item.dishName,
      description: item.description,
      course: item.course,
      price: item.price
    });
    setEditingId(item.id);
    setErrors({});
  }

  function deleteMenuItem(item) {
    Alert.alert(
      'Delete menu item',
      `Are you sure you want to delete "${item.dishName}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setMenuItems(items => items.filter(current => current.id !== item.id));
            if (editingId === item.id) resetForm();
          }
        }
      ]
    );
  }

  function clearSearchAndFilter() {
    setSearchText('');
    setSelectedCourse('All');
  }

  function renderMenuItem(item) {
    return (
      <View key={item.id} style={styles.menuCard}>
        <View style={styles.itemTop}>
          <View style={styles.itemText}>
            <Text style={styles.dishTitle}>{item.dishName}</Text>
            <Text style={styles.courseTag}>{item.course}</Text>
          </View>
          <Text style={styles.price}>{formatPrice(item.price)}</Text>
        </View>

        <Text style={styles.description}>{item.description}</Text>

        <View style={styles.actionRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Edit ${item.dishName}`}
            style={styles.editButton}
            onPress={() => startEditing(item)}
          >
            <Text style={styles.editButtonText}>Edit item</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Delete ${item.dishName}`}
            style={styles.deleteButton}
            onPress={() => deleteMenuItem(item)}
          >
            <Text style={styles.deleteButtonText}>Delete</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Text style={styles.eyebrow}>RESTAURANT MENU</Text>
            <Text style={styles.title}>Chef's Menu Manager</Text>
            <Text style={styles.subtitle}>
              Manage dishes, find menu items and track your menu at a glance.
            </Text>
          </View>

          <View style={styles.formCard}>
            <Text style={styles.sectionTitle}>
              {editingId ? 'Edit Menu Item' : 'Add Menu Item'}
            </Text>

            <Text style={styles.label}>Dish Name *</Text>
            <TextInput
              style={[styles.input, errors.dishName && styles.inputError]}
              placeholder="e.g. Chicken Alfredo"
              placeholderTextColor="#8a968d"
              value={form.dishName}
              onChangeText={value => updateForm('dishName', value)}
              maxLength={60}
              returnKeyType="next"
            />
            {!!errors.dishName && <Text style={styles.errorText}>{errors.dishName}</Text>}

            <Text style={styles.label}>Description *</Text>
            <TextInput
              style={[
                styles.input,
                styles.multilineInput,
                errors.description && styles.inputError
              ]}
              placeholder="Describe the dish"
              placeholderTextColor="#8a968d"
              value={form.description}
              onChangeText={value => updateForm('description', value)}
              multiline
              textAlignVertical="top"
              maxLength={250}
            />
            {!!errors.description && (
              <Text style={styles.errorText}>{errors.description}</Text>
            )}

            <Text style={styles.label}>Course *</Text>
            <View style={styles.courseRow}>
              {COURSES.map(option => (
                <Pressable
                  key={option}
                  accessibilityRole="button"
                  accessibilityState={{ selected: form.course === option }}
                  style={[
                    styles.courseOption,
                    form.course === option && styles.courseOptionSelected
                  ]}
                  onPress={() => updateForm('course', option)}
                >
                  <Text
                    style={[
                      styles.courseOptionText,
                      form.course === option && styles.courseOptionTextSelected
                    ]}
                  >
                    {option}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={styles.label}>Price (R) *</Text>
            <TextInput
              style={[styles.input, errors.price && styles.inputError]}
              placeholder="e.g. 85.00"
              placeholderTextColor="#8a968d"
              value={form.price}
              onChangeText={value => updateForm('price', value)}
              keyboardType="decimal-pad"
              maxLength={12}
            />
            {!!errors.price && <Text style={styles.errorText}>{errors.price}</Text>}

            <Pressable
              accessibilityRole="button"
              style={styles.saveButton}
              onPress={saveMenuItem}
            >
              <Text style={styles.saveButtonText}>
                {editingId ? 'Save Changes' : 'Add Menu Item'}
              </Text>
            </Pressable>

            {editingId ? (
              <Pressable style={styles.cancelButton} onPress={resetForm}>
                <Text style={styles.cancelButtonText}>Cancel Editing</Text>
              </Pressable>
            ) : (
              <Text style={styles.requiredNote}>* All fields are required.</Text>
            )}
          </View>

          <View style={styles.statisticsSection}>
            <Text style={styles.sectionTitle}>Menu Statistics</Text>
            <View style={styles.statRow}>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{statistics.total}</Text>
                <Text style={styles.statLabel}>Total menu items</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{formatPrice(statistics.average)}</Text>
                <Text style={styles.statLabel}>Average item price</Text>
              </View>
            </View>

            <View style={styles.courseStatsCard}>
              <Text style={styles.courseStatsTitle}>Items available by course</Text>
              {statistics.courses.map(course => (
                <View key={course.name} style={styles.courseStatRow}>
                  <Text style={styles.courseStatName}>{course.name}</Text>
                  <Text style={styles.courseStatCount}>{course.count}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.searchCard}>
            <Text style={styles.sectionTitle}>Find Menu Items</Text>
            <Text style={styles.label}>Search by dish name</Text>
            <TextInput
              style={styles.input}
              placeholder="Type a dish name..."
              placeholderTextColor="#8a968d"
              value={searchText}
              onChangeText={setSearchText}
              returnKeyType="search"
            />

            <Text style={styles.label}>Filter by course</Text>
            <View style={styles.filterRow}>
              {['All', ...COURSES].map(option => (
                <Pressable
                  key={option}
                  accessibilityRole="button"
                  accessibilityState={{ selected: selectedCourse === option }}
                  style={[
                    styles.filterOption,
                    selectedCourse === option && styles.filterOptionSelected
                  ]}
                  onPress={() => setSelectedCourse(option)}
                >
                  <Text
                    style={[
                      styles.filterOptionText,
                      selectedCourse === option && styles.filterOptionTextSelected
                    ]}
                  >
                    {option}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Pressable style={styles.clearButton} onPress={clearSearchAndFilter}>
              <Text style={styles.clearButtonText}>Clear Search & Filter</Text>
            </Pressable>
          </View>

          <View style={styles.listHeader}>
            <View>
              <Text style={styles.sectionTitle}>Menu Items</Text>
              <Text style={styles.listSubtitle}>
                Showing {filteredItems.length} of {menuItems.length} items
              </Text>
            </View>
          </View>

          {filteredItems.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.emptyTitle}>
                {menuItems.length === 0 ? 'No menu items yet' : 'No matching items'}
              </Text>
              <Text style={styles.emptyText}>
                {menuItems.length === 0
                  ? 'Complete the form above and add your first dish.'
                  : 'Try another dish name or course, or clear the search and filter.'}
              </Text>
            </View>
          ) : (
            <View style={styles.list}>{filteredItems.map(renderMenuItem)}</View>
          )}

          <Text style={styles.footer}>Chef's Menu Manager · Part 3</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  safeArea: { flex: 1, backgroundColor: '#f4f6f3' },
  container: { padding: 18, paddingBottom: 40 },
  header: { paddingTop: 12, paddingBottom: 20 },
  eyebrow: {
    color: '#46745c',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.6,
    marginBottom: 8
  },
  title: { color: '#183b2b', fontSize: 28, fontWeight: '800', lineHeight: 34 },
  subtitle: { color: '#617067', fontSize: 14, marginTop: 8, lineHeight: 20 },
  formCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e2e9e3',
    marginBottom: 24
  },
  sectionTitle: { color: '#203b2d', fontSize: 20, fontWeight: '800' },
  label: { color: '#344b3d', fontSize: 13, fontWeight: '700', marginTop: 16, marginBottom: 7 },
  input: {
    backgroundColor: '#f8faf8',
    borderWidth: 1,
    borderColor: '#dce5dd',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 15,
    color: '#1f3026'
  },
  inputError: { borderColor: '#c44b4b' },
  errorText: { color: '#b33a3a', fontSize: 12, marginTop: 5 },
  multilineInput: { minHeight: 82 },
  courseRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  courseOption: {
    borderWidth: 1,
    borderColor: '#d5e1d7',
    borderRadius: 9,
    paddingVertical: 10,
    paddingHorizontal: 11,
    backgroundColor: '#f8faf8'
  },
  courseOptionSelected: { backgroundColor: '#1f6a46', borderColor: '#1f6a46' },
  courseOptionText: { color: '#43564a', fontSize: 12, fontWeight: '600' },
  courseOptionTextSelected: { color: '#ffffff' },
  saveButton: {
    backgroundColor: '#1f6a46',
    borderRadius: 11,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 22
  },
  saveButtonText: { color: '#ffffff', fontWeight: '800', fontSize: 16 },
  requiredNote: { color: '#7a887e', fontSize: 11, marginTop: 10 },
  cancelButton: { alignItems: 'center', paddingVertical: 12, marginTop: 4 },
  cancelButtonText: { color: '#52685a', fontWeight: '700', fontSize: 13 },
  statisticsSection: { marginBottom: 24 },
  statRow: { flexDirection: 'row', gap: 10, marginTop: 12 },
  statCard: {
    flex: 1,
    backgroundColor: '#e7f0e9',
    borderRadius: 13,
    padding: 16,
    minHeight: 90,
    justifyContent: 'center'
  },
  statValue: { color: '#1f6a46', fontSize: 23, fontWeight: '800' },
  statLabel: { color: '#52685a', fontSize: 11, marginTop: 5 },
  courseStatsCard: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e2e9e3',
    borderRadius: 13,
    padding: 16,
    marginTop: 10
  },
  courseStatsTitle: { color: '#203b2d', fontSize: 14, fontWeight: '800', marginBottom: 8 },
  courseStatRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 9,
    borderTopWidth: 1,
    borderTopColor: '#edf1ed'
  },
  courseStatName: { color: '#52685a', fontSize: 13 },
  courseStatCount: { color: '#1f6a46', fontWeight: '800', fontSize: 13 },
  searchCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#e2e9e3',
    marginBottom: 22
  },
  filterRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  filterOption: {
    borderWidth: 1,
    borderColor: '#d5e1d7',
    borderRadius: 9,
    paddingVertical: 9,
    paddingHorizontal: 11,
    backgroundColor: '#f8faf8'
  },
  filterOptionSelected: { backgroundColor: '#1f6a46', borderColor: '#1f6a46' },
  filterOptionText: { color: '#43564a', fontSize: 12, fontWeight: '600' },
  filterOptionTextSelected: { color: '#ffffff' },
  clearButton: { alignSelf: 'flex-start', marginTop: 14, paddingVertical: 8 },
  clearButtonText: { color: '#1f6a46', fontSize: 13, fontWeight: '800' },
  listHeader: { marginBottom: 12 },
  listSubtitle: { color: '#78857b', fontSize: 12, marginTop: 4 },
  emptyCard: { backgroundColor: '#eaf0eb', borderRadius: 14, padding: 22, alignItems: 'center' },
  emptyTitle: { color: '#284a36', fontSize: 16, fontWeight: '800' },
  emptyText: { color: '#627368', textAlign: 'center', fontSize: 13, lineHeight: 19, marginTop: 6 },
  list: { gap: 12 },
  menuCard: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e2e9e3'
  },
  itemTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 },
  itemText: { flex: 1 },
  dishTitle: { color: '#203b2d', fontSize: 17, fontWeight: '800' },
  courseTag: { color: '#548064', fontSize: 12, fontWeight: '700', marginTop: 4 },
  price: { color: '#1f6a46', fontSize: 16, fontWeight: '800' },
  description: { color: '#627067', fontSize: 14, lineHeight: 20, marginTop: 12 },
  actionRow: { flexDirection: 'row', gap: 9, marginTop: 14 },
  editButton: {
    borderWidth: 1,
    borderColor: '#b8d0bf',
    borderRadius: 8,
    paddingVertical: 9,
    paddingHorizontal: 13
  },
  editButtonText: { color: '#1f6a46', fontSize: 12, fontWeight: '700' },
  deleteButton: {
    borderWidth: 1,
    borderColor: '#e5c7c7',
    borderRadius: 8,
    paddingVertical: 9,
    paddingHorizontal: 13
  },
  deleteButtonText: { color: '#a43b3b', fontSize: 12, fontWeight: '700' },
  footer: { textAlign: 'center', color: '#8a968d', fontSize: 11, marginTop: 28 }
});
