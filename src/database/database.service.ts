import { Injectable, OnModuleInit } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class DatabaseService implements OnModuleInit {
  private staffs: any[] = [];
  private loans: any[] = [];
  private tokenBlacklist: Set<string> = new Set();

  onModuleInit() {
    try {
      const staffsPath = path.join(__dirname, '..', 'staffs.json');
      const loansPath = path.join(__dirname, '..', 'loans.json');

      if (fs.existsSync(staffsPath)) {
        this.staffs = JSON.parse(fs.readFileSync(staffsPath, 'utf8'));
      }
      if (fs.existsSync(loansPath)) {
        this.loans = JSON.parse(fs.readFileSync(loansPath, 'utf8'));
      }
    } catch (err) {
      console.error('Failed to load initial data:', err);
    }
  }

  getStaffByEmail(email: string) {
    return this.staffs.find((s) => s.email === email);
  }

  getStaffById(id: number) {
    return this.staffs.find((s) => s.id === id);
  }

  getAllLoans() {
    return this.loans;
  }

  deleteLoan(id: string) {
    const initialLength = this.loans.length;
    this.loans = this.loans.filter((l) => l.id !== id);
    return this.loans.length !== initialLength;
  }

  blacklistToken(token: string) {
    this.tokenBlacklist.add(token);
  }

  isTokenBlacklisted(token: string) {
    return this.tokenBlacklist.has(token);
  }
}
