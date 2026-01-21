import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from './appointment.entity';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { ActiveUser } from '../auth/active-user.interface';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment) private repo: Repository<Appointment>,
  ) {}

  async create(user: ActiveUser, dto: CreateAppointmentDto) {
    const a = this.repo.create({
      user: { id: user.userId },
      provider: { id: dto.providerId },
      dateTime: new Date(dto.dateTime),
      notes: dto.notes,
    });
    return this.repo.save(a);
  }

  async findAll(user: ActiveUser) {
    if (user.role === 'admin') return this.repo.find();
    return this.repo.find({ where: { user: { id: user.userId } } });
  }

  async findOne(id: string) {
    const a = await this.repo.findOne({ where: { id }, relations: ['user'] });
    if (!a) throw new NotFoundException('Appointment not found');
    return a;
  }

  async update(user: ActiveUser, id: string, partial: Partial<Appointment>) {
    const a = await this.findOne(id);
    if (user.role !== 'admin' && a.user.id !== user.userId)
      throw new ForbiddenException();
    await this.repo.update(id, partial);
    return this.findOne(id);
  }

  async remove(user: ActiveUser, id: string) {
    const a = await this.findOne(id);
    if (user.role !== 'admin' && a.user.id !== user.userId)
      throw new ForbiddenException();
    return this.repo.remove(a);
  }
}
