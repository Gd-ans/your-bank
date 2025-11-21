// Firebase Location Service
// This file handles saving location data to Firebase Firestore

import { db } from './firebase-config.js';
import { collection, addDoc, serverTimestamp, query, orderBy, limit, getDocs } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

/**
 * Saves location data to Firebase Firestore
 * @param {Object} locationData - The location object containing coordinates and metadata
 */
export async function saveLocationToFirebase(locationData) {
    try {
        // Add a timestamp for when the data is saved
        const locationWithTimestamp = {
            ...locationData,
            savedAt: serverTimestamp(),
            savedAtLocal: new Date().toISOString()
        };

        // Save to Firestore collection 'locations'
        const docRef = await addDoc(collection(db, 'locations'), locationWithTimestamp);
        
        console.log('✅ Location saved to Firebase!');
        console.log('Document ID:', docRef.id);
        console.log('Location Data:', locationWithTimestamp);
        
        return {
            success: true,
            documentId: docRef.id,
            data: locationWithTimestamp
        };
    } catch (error) {
        console.error('❌ Error saving location to Firebase:', error);
        
        // Check for blocked by client error (usually ad blocker)
        let errorMessage = error.message;
        if (error.message.includes('ERR_BLOCKED_BY_CLIENT') || 
            error.message.includes('blocked') ||
            error.code === 'permission-denied') {
            errorMessage = 'ERR_BLOCKED_BY_CLIENT - This is usually caused by an ad blocker or browser extension blocking Firebase. Please disable ad blockers for this site or check Firestore security rules.';
        }
        
        return {
            success: false,
            error: errorMessage,
            errorCode: error.code,
            fullError: error
        };
    }
}

/**
 * Gets all saved locations from Firebase
 */
export async function getAllLocations() {
    try {
        const q = query(collection(db, 'locations'), orderBy('savedAt', 'desc'));
        const snapshot = await getDocs(q);
        
        const locations = [];
        snapshot.forEach(doc => {
            locations.push({
                id: doc.id,
                ...doc.data()
            });
        });
        
        console.log('📍 All locations:', locations);
        return locations;
    } catch (error) {
        console.error('❌ Error getting locations from Firebase:', error);
        return [];
    }
}

/**
 * Gets the most recent location from Firebase
 */
export async function getLatestLocation() {
    try {
        const q = query(collection(db, 'locations'), orderBy('savedAt', 'desc'), limit(1));
        const snapshot = await getDocs(q);
        
        if (!snapshot.empty) {
            const doc = snapshot.docs[0];
            const location = {
                id: doc.id,
                ...doc.data()
            };
            console.log('📍 Latest location:', location);
            return location;
        } else {
            console.log('No locations found in Firebase');
            return null;
        }
    } catch (error) {
        console.error('❌ Error getting latest location from Firebase:', error);
        return null;
    }
}
