'use client';

import { initializeFirebase } from "@/firebase";

/**
 * This file provides a compatibility layer for existing code.
 * It uses the centralized initialization logic to ensure consistent configuration
 * and prevent invalid API key errors during initialization.
 */
const { firestore, auth } = initializeFirebase();

export { firestore as db, auth };
