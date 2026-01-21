import { IsEnum, IsOptional } from 'class-validator';
import { AppointmentStatus } from '../appointment.entity';

export class UpdateAppointmentDto {
  @IsOptional()
  @IsEnum(AppointmentStatus)
  status?: AppointmentStatus;

  @IsOptional()
  notes?: string;
}
