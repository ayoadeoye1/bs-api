import {
  Controller,
  Get,
  Delete,
  Param,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { LoansService } from './loans.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@ApiTags('loans')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('loans')
export class LoansController {
  constructor(private readonly loansService: LoansService) {}

  @Get()
  @ApiOperation({ summary: 'Fetch all loans' })
  @ApiQuery({ name: 'status', required: false, enum: ['pending', 'active'] })
  @ApiResponse({ status: 200, description: 'Return all loans' })
  findAll(@Req() req: any, @Query('status') status: string) {
    return this.loansService.findAll(req.user.role, status);
  }

  @Get('expired')
  @ApiOperation({ summary: 'Fetch all expired loans' })
  @ApiResponse({
    status: 200,
    description: 'Return all loans with past maturityDate',
  })
  findExpired(@Req() req: any) {
    return this.loansService.findExpired(req.user.role);
  }

  @Get(':userEmail/get')
  @ApiOperation({ summary: 'Fetch loans by user email' })
  @ApiParam({ name: 'userEmail', description: 'Email of the applicant' })
  @ApiResponse({
    status: 200,
    description: 'Return loans associated with the email',
  })
  findByUserEmail(@Req() req: any, @Param('userEmail') userEmail: string) {
    return this.loansService.findByUserEmail(userEmail, req.user.role);
  }

  @Roles('superAdmin')
  @Delete(':loanId/delete')
  @ApiOperation({ summary: 'Delete a loan record' })
  @ApiParam({ name: 'loanId', description: 'ID of the loan to delete' })
  @ApiResponse({ status: 200, description: 'Loan deleted successfully' })
  @ApiResponse({
    status: 403,
    description: 'Forbidden: Only superAdmin can perform this action',
  })
  remove(@Req() req: any, @Param('loanId') loanId: string) {
    return this.loansService.delete(loanId, req.user.role);
  }
}
