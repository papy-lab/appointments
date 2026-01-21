import { IsUUID, IsString, IsDateString, IsOptional } from 'class-validator';

export class CreateAppointmentDto {
  @IsUUID()
  providerId: string;

  @IsDateString()
  dateTime: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
