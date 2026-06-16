import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../users/user.entity';
import { CreateServiceDto } from './dto/create-service.dto';
import { Service } from './service.entity';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private readonly servicesRepository: Repository<Service>,
  ) {}

  async findAllPublic() {
    const services = await this.servicesRepository.find({
      relations: { provider: true },
      order: { id: 'ASC' },
    });

    return services.map((service) => ({
      id: service.id,
      title: service.title,
      category: service.category,
      price: Number(service.price),
      providerName: service.provider.name,
    }));
  }

  async create(providerId: number, dto: CreateServiceDto) {
    const service = this.servicesRepository.create({
      ...dto,
      provider: { id: providerId } as User,
    });

    const saved = await this.servicesRepository.save(service);

    return {
      id: saved.id,
      title: saved.title,
      category: saved.category,
      description: saved.description,
      price: Number(saved.price),
      providerId,
    };
  }
}
