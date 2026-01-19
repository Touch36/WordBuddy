import { db, auth } from './firebase';
import { collection, doc, setDoc, getDoc, updateDoc, increment, serverTimestamp, getDocs, deleteDoc } from 'firebase/firestore';
import { getUserCollection } from './appMode';

export interface WordStats {
  wordId: string;
  word: string;
  timesShown: number;
  timesCorrect: number;
  timesIncorrect: number;
  lastReviewed: Date | null;
  successRate: number;
}

// Track when a word is shown
export async function trackWordShown(wordId: string, word: string) {
  const userId = auth.currentUser?.uid;
  console.log('trackWordShown called:', { userId, wordId, word });
  
  if (!userId) {
    console.error('No user ID - auth not ready');
    return;
  }

  const userColl = getUserCollection();
  const wordRef = doc(db, `${userColl}/${userId}/words/${wordId}`);
  
  try {
    const wordDoc = await getDoc(wordRef);
    
    if (wordDoc.exists()) {
      await updateDoc(wordRef, {
        timesShown: increment(1),
        lastReviewed: serverTimestamp()
      });
      console.log('Word updated:', wordId);
    } else {
      await setDoc(wordRef, {
        wordId,
        word,
        timesShown: 1,
        timesCorrect: 0,
        timesIncorrect: 0,
        lastReviewed: serverTimestamp()
      });
      console.log('Word created:', wordId);
    }
  } catch (error) {
    console.error('Error tracking word:', error);
  }
}

// Track correct response
export async function trackWordCorrect(wordId: string) {
  const userId = auth.currentUser?.uid;
  if (!userId) return;

  const userColl = getUserCollection();
  const wordRef = doc(db, `${userColl}/${userId}/words/${wordId}`);
  
  try {
    await updateDoc(wordRef, {
      timesCorrect: increment(1)
    });
  } catch (error) {
    console.error('Error tracking correct:', error);
  }
}

// Track incorrect response
export async function trackWordIncorrect(wordId: string) {
  const userId = auth.currentUser?.uid;
  if (!userId) return;

  const userColl = getUserCollection();
  const wordRef = doc(db, `${userColl}/${userId}/words/${wordId}`);
  
  try {
    await updateDoc(wordRef, {
      timesIncorrect: increment(1)
    });
  } catch (error) {
    console.error('Error tracking incorrect:', error);
  }
}

// Get all word stats for dashboard
export async function getWordStats(): Promise<WordStats[]> {
  const userId = auth.currentUser?.uid;
  if (!userId) return [];

  try {
    const userColl = getUserCollection();
    const wordsRef = collection(db, `${userColl}/${userId}/words`);
    const snapshot = await getDocs(wordsRef);
    
    return snapshot.docs.map(docSnap => {
      const data = docSnap.data();
      const successRate = data.timesShown > 0 
        ? Math.round((data.timesCorrect / data.timesShown) * 100)
        : 0;
      
      return {
        wordId: data.wordId,
        word: data.word,
        timesShown: data.timesShown,
        timesCorrect: data.timesCorrect,
        timesIncorrect: data.timesIncorrect,
        lastReviewed: data.lastReviewed?.toDate() || null,
        successRate
      };
    });
  } catch (error) {
    console.error('Error getting word stats:', error);
    return [];
  }
}

// Clear test data
export async function clearTestData() {
  const userId = auth.currentUser?.uid;
  if (!userId) return;

  try {
    const wordsRef = collection(db, `test-users/${userId}/words`);
    const snapshot = await getDocs(wordsRef);
    
    const deletePromises = snapshot.docs.map(docSnap => 
      deleteDoc(docSnap.ref)
    );
    
    await Promise.all(deletePromises);
    console.log('Test data cleared');
  } catch (error) {
    console.error('Error clearing test data:', error);
  }
}
// Get mastery status for all words
export async function getWordMasteryData(): Promise<{
  new: string[];
  learning: string[];
  mastered: string[];
}> {
  const userId = auth.currentUser?.uid;
  if (!userId) return { new: [], learning: [], mastered: [] };

  try {
    const userColl = getUserCollection();
    const wordsRef = collection(db, `${userColl}/${userId}/words`);
    const snapshot = await getDocs(wordsRef);
    
    const newWords: string[] = [];
    const learning: string[] = [];
    const mastered: string[] = [];
    
    snapshot.docs.forEach(docSnap => {
      const data = docSnap.data();
      const wordId = data.wordId;
      const timesCorrect = data.timesCorrect || 0;
      const timesShown = data.timesShown || 0;
      
      if (timesShown === 0) {
        newWords.push(wordId);
      } else if (timesCorrect >= 5) {
        mastered.push(wordId);
      } else {
        learning.push(wordId);
      }
    });
    
    return { new: newWords, learning, mastered };
  } catch (error) {
    console.error('Error getting mastery data:', error);
    return { new: [], learning: [], mastered: [] };
  }
}