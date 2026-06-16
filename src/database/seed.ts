import { AppDataSource } from './data-source';
import { seedServices, seedUsers } from './seed-data';
import { Service } from '../services/service.entity';
import { User } from '../users/user.entity';

async function runSeed() {
  await AppDataSource.initialize();

  const userRepository = AppDataSource.getRepository(User);
  const serviceRepository = AppDataSource.getRepository(Service);

  console.log('Limpiando datos existentes...');
  await serviceRepository.createQueryBuilder().delete().execute();
  await userRepository.createQueryBuilder().delete().execute();

  console.log('Insertando freelancers...');
  const users = await userRepository.save(seedUsers);

  const usersByEmail = new Map(users.map((user) => [user.email, user]));

  console.log('Insertando servicios...');
  const services = seedServices.map((service) => {
    const provider = usersByEmail.get(service.providerEmail);

    if (!provider) {
      throw new Error(
        `No se encontró el freelancer con email: ${service.providerEmail}`,
      );
    }

    return serviceRepository.create({
      title: service.title,
      category: service.category,
      description: service.description,
      price: service.price,
      provider,
    });
  });

  await serviceRepository.save(services);

  console.log(`Seed completado: ${users.length} usuarios, ${services.length} servicios.`);
  await AppDataSource.destroy();
}

runSeed().catch((error) => {
  console.error('Error ejecutando el seed:', error);
  process.exit(1);
});
