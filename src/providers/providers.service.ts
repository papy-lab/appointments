import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Provider } from './provider.entity';
import { CreateProviderDto } from './dto/create-provider.dto';

@Injectable()
export class ProvidersService {
  constructor(@InjectRepository(Provider) private repo: Repository<Provider>) {}

  create(dto: CreateProviderDto) {
    const e = this.repo.create(dto);
    return this.repo.save(e);
  }

  findAll() {
    return this.repo.find();
  }

  async findOne(id: string) {
    const p = await this.repo.findOne({ where: { id } });
    if (!p) throw new NotFoundException('Provider not found');
    return p;
  }

  async update(id: string, partial: Partial<Provider>) {
    await this.repo.update(id, partial);
    return this.findOne(id);
  }

  async remove(id: string) {
    const p = await this.findOne(id);
    return this.repo.remove(p);
  }
}
