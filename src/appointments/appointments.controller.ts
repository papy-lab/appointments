import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  UseGuards,
  Request,
  ParseUUIDPipe,
} from '@nestjs/common';
import { AppointmentsService } from './appointments.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { ActiveUser } from '../auth/active-user.interface';

@Controller('appointments')
export class AppointmentsController {
  constructor(private svc: AppointmentsService) { }

  @UseGuards(JwtAuthGuard)
  @Get()
  findAll(@Request() req: { user: ActiveUser }) {
    return this.svc.findAll(req.user);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.svc.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(
    @Request() req: { user: ActiveUser },
    @Body() dto: CreateAppointmentDto,
  ) {
    return this.svc.create(req.user, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(
    @Request() req: { user: ActiveUser },
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAppointmentDto,
  ) {
    return this.svc.update(req.user, id, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Request() req: { user: ActiveUser }, @Param('id', ParseUUIDPipe) id: string) {
    return this.svc.remove(req.user, id);
  }
}
