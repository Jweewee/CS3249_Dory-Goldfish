// Browser-Compatible Memory Service
// Note: This is a simplified in-browser implementation
// For production, use mem0 on a backend server

import type { Memory as MemoryType, Message } from '../types';

// Simple in-memory storage (for demo purposes)
// In production, this would call a backend API that uses mem0
class BrowserMemoryStore {
  private memories: MemoryType[] = [];

  constructor() {
    // Try to load from localStorage
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const stored = localStorage.getItem('dory_memories');
      if (stored) {
        this.memories = JSON.parse(stored);
        // Convert date strings back to Date objects
        this.memories = this.memories.map(m => ({
          ...m,
          dateReferenced: new Date(m.dateReferenced),
        }));
      }
    } catch (error) {
      console.error('Error loading memories from storage:', error);
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem('dory_memories', JSON.stringify(this.memories));
    } catch (error) {
      console.error('Error saving memories to storage:', error);
    }
  }

  add(memory: MemoryType) {
    this.memories.push(memory);
    this.saveToStorage();
  }

  search(query: string): MemoryType[] {
    // Simple keyword-based search
    const keywords = query.toLowerCase().split(' ').filter(w => w.length > 3);

    return this.memories
      .filter(m => {
        const content = m.content.toLowerCase();
        return keywords.some(keyword => content.includes(keyword));
      })
      .sort((a, b) => b.dateReferenced.getTime() - a.dateReferenced.getTime())
      .slice(0, 3); // Return top 3 most recent relevant memories
  }

  getAll(): MemoryType[] {
    return [...this.memories].sort(
      (a, b) => b.dateReferenced.getTime() - a.dateReferenced.getTime()
    );
  }

  delete(id: string): boolean {
    const beforeLength = this.memories.length;
    this.memories = this.memories.filter(m => m.id !== id);
    const deleted = this.memories.length < beforeLength;
    if (deleted) {
      this.saveToStorage();
    }
    return deleted;
  }

  deleteAll() {
    this.memories = [];
    this.saveToStorage();
  }
}

// Singleton instance
const memoryStore = new BrowserMemoryStore();

/**
 * Add conversation messages to memory
 * Extracts key insights from the conversation
 */
export async function addToMemory(
  messages: Message[],
  userId: string
): Promise<void> {
  try {
    // Extract meaningful content from the conversation
    const userMessages = messages.filter(m => m.type === 'user');
    const doryMessages = messages.filter(m => m.type === 'dory');

    if (userMessages.length === 0) return;

    // Create a memory from the conversation
    // In a real implementation, we'd use LLM to extract semantic meaning
    // For now, we'll store the most meaningful user messages
    userMessages.forEach((msg, index) => {
      if (msg.content.length > 20) { // Only store substantial messages
        const memory: MemoryType = {
          id: `mem-${Date.now()}-${index}`,
          content: msg.content,
          dateReferenced: new Date(),
          preview: msg.content.slice(0, 50) + (msg.content.length > 50 ? '...' : ''),
        };
        memoryStore.add(memory);
      }
    });

    console.log('✅ Added conversation to browser memory');
  } catch (error) {
    console.error('❌ Error adding to memory:', error);
    throw error;
  }
}

/**
 * Search memories relevant to a query
 */
export async function searchMemories(
  query: string,
  userId: string
): Promise<MemoryType[]> {
  try {
    const results = memoryStore.search(query);
    console.log(`✅ Found ${results.length} relevant memories for query:`, query);
    return results;
  } catch (error) {
    console.error('❌ Error searching memories:', error);
    return [];
  }
}

/**
 * Get all memories for a user
 */
export async function getAllMemories(userId: string): Promise<MemoryType[]> {
  try {
    const memories = memoryStore.getAll();
    console.log(`✅ Retrieved ${memories.length} total memories`);
    return memories;
  } catch (error) {
    console.error('❌ Error getting all memories:', error);
    return [];
  }
}

/**
 * Delete a specific memory
 */
export async function deleteMemory(memoryId: string): Promise<boolean> {
  try {
    const deleted = memoryStore.delete(memoryId);
    if (deleted) {
      console.log('✅ Deleted memory:', memoryId);
    }
    return deleted;
  } catch (error) {
    console.error('❌ Error deleting memory:', error);
    return false;
  }
}

/**
 * Delete all memories for a user
 */
export async function deleteAllMemories(userId: string): Promise<boolean> {
  try {
    memoryStore.deleteAll();
    console.log('✅ Deleted all memories');
    return true;
  } catch (error) {
    console.error('❌ Error deleting all memories:', error);
    return false;
  }
}
