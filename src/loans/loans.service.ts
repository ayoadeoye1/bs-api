import {
  Injectable,
  ForbiddenException,
  NotFoundException,
} from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class LoansService {
  constructor(private db: DatabaseService) {}

  private mapLoanBasisOnRole(loan: any, role: string) {
    if (role !== 'admin' && role !== 'superAdmin') {
      const { applicant, ...rest } = loan;
      const { totalLoan, ...applicantWithoutTotal } = applicant;
      return { ...rest, applicant: applicantWithoutTotal };
    }
    return loan;
  }

  findAll(role: string, status?: string) {
    let loans = this.db.getAllLoans();
    if (status && ['pending', 'active'].includes(status)) {
      loans = loans.filter((l) => l.status === status);
    }
    return loans.map((l) => this.mapLoanBasisOnRole(l, role));
  }

  findByUserEmail(email: string, role: string) {
    const loans = this.db
      .getAllLoans()
      .filter((l) => l.applicant.email === email);
    if (!loans.length) {
      return { loans: [] };
    }
    return { loans: loans.map((l) => this.mapLoanBasisOnRole(l, role)) };
  }

  findExpired(role: string) {
    const now = new Date();
    const loans = this.db
      .getAllLoans()
      .filter((l) => new Date(l.maturityDate) < now);
    return loans.map((l) => this.mapLoanBasisOnRole(l, role));
  }

  delete(id: string, role: string) {
    if (role !== 'superAdmin') {
      throw new ForbiddenException(
        'Forbidden: Only superAdmin can delete loan data',
      );
    }
    const deleted = this.db.deleteLoan(id);
    if (!deleted) {
      throw new NotFoundException('Loan not found');
    }
    return { message: 'Loan deleted successfully' };
  }
}
