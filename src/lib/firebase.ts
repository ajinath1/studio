
'use client';

import { initializeFirebase } from "@/firebase";

/**
 * This file provides a compatibility layer for existing code.
 * It uses a getter pattern to ensure Firebase is only initialized when needed
 * and remains SSR-safe by avoiding top-level side effects.
 */
export const getFirestoreDb = () => initializeFirebase().firestore;
export const getFirebaseAuth = () => initializeFirebase().auth;

// For legacy code that expects static exports, we export a proxy or functions.
// Note: It's preferred to use the Firebase hooks (useFirestore, useAuth) in React components.
