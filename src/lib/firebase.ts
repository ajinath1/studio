'use client';

import { initializeFirebase } from "@/firebase";

// This file is maintained for backward compatibility with existing components
// but redirecting to the central initialization logic.
const { firestore, auth } = initializeFirebase();

export { firestore as db, auth };
