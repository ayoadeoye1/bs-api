import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({
    description: 'User email address',
    example: 'edwinjohn@example.com',
  })
  email!: string;

  @ApiProperty({
    description: 'User password',
    example: '12345Pass',
  })
  password!: string;
}
