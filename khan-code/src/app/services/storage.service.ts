import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private readonly USER_CODE_PREFIX = 'userCode_';
  private readonly LAST_VIEWED = 'lastViewedAlgorithm';

  saveUserCode(algorithmId: string, code: string): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(`${this.USER_CODE_PREFIX}${algorithmId}`, code);
    }
  }

  getUserCode(algorithmId: string): string | null {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem(`${this.USER_CODE_PREFIX}${algorithmId}`);
    }
    return null;
  }

  saveLastViewed(algorithmId: string): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.LAST_VIEWED, algorithmId);
    }
  }

  getLastViewed(): string | null {
    if (typeof localStorage !== 'undefined') {
      return localStorage.getItem(this.LAST_VIEWED);
    }
    return null;
  }

  clearUserCode(algorithmId: string): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(`${this.USER_CODE_PREFIX}${algorithmId}`);
    }
  }

  clearAllData(): void {
    if (typeof localStorage !== 'undefined') {
      localStorage.clear();
    }
  }

  exportProgress(): string {
    if (typeof localStorage === 'undefined') return '{}';
    
    const data: { [key: string]: string } = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        data[key] = localStorage.getItem(key) || '';
      }
    }
    return JSON.stringify(data, null, 2);
  }

  importProgress(jsonData: string): void {
    if (typeof localStorage === 'undefined') return;
    
    try {
      const data = JSON.parse(jsonData);
      Object.keys(data).forEach(key => {
        localStorage.setItem(key, data[key]);
      });
    } catch (error) {
      console.error('Failed to import progress:', error);
    }
  }
}
