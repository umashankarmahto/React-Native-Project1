import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

const Project = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerBadge}>CM Visit in Kuppam</Text>
      </View>

      <Image
        source={{ uri: 'https://via.placeholder.com/350x200' }} // Replace with the actual image URL
        style={styles.mainImage}
      />

      <View style={styles.footer}>
        <View style={styles.profileContainer}>
          <Image
            source={{ uri: 'https://via.placeholder.com/50' }} // Replace with the actual profile image URL
            style={styles.profileImage}
          />
          <View>
            <Text style={styles.profileName}>Pankaj Reddy</Text>
            <Text style={styles.profileSubtitle}>Kuppam Municipality</Text>
          </View>
        </View>

        <View style={styles.reactionsContainer}>
          <Text style={styles.reactionText}>👍 1.1k</Text>
          <Text style={styles.reactionText}>💬 100</Text>
          <Text style={styles.reactionText}>🔗 2</Text>
        </View>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Read Details</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 15,
    overflow: 'hidden',
    margin: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  header: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: '#d6a456',
    borderRadius: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  headerBadge: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  mainImage: {
    width: '100%',
    height: 200,
  },
  footer: {
    padding: 15,
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 10,
  },
  profileName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  profileSubtitle: {
    fontSize: 12,
    color: '#777',
  },
  reactionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  reactionText: {
    fontSize: 14,
    color: '#333',
  },
  button: {
    backgroundColor: '#d6a456',
    borderRadius: 5,
    paddingVertical: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
});

export default Project;
